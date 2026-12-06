import { contactSchema, formatContact, type ContactData } from '@/lib/contact';
import { createRateLimiter, type RateLimitDecision, type RateLimiter } from '@/lib/server/rate-limit';

export const MAX_CONTACT_BODY_BYTES = 16 * 1024;
export const TELEGRAM_TIMEOUT_MS = 8_000;
export const MAX_TELEGRAM_TEXT_CHARS = 4_096;

export type ContactErrorCode =
  'invalid' | 'spam' | 'rate_limited' | 'unconfigured' | 'delivery_failed' | 'too_large' | 'unsupported';

export type ContactHandlerEnvironment = Readonly<Record<string, string | undefined>>;

export interface ContactHandlerOptions {
  env?: ContactHandlerEnvironment;
  fetchImpl?: typeof fetch;
  rateLimiter?: RateLimiter;
  now?: () => number;
  maxBodyBytes?: number;
  telegramTimeoutMs?: number;
  trustProxy?: boolean;
  vercel?: boolean;
}

export interface ClientAddressOptions {
  trustProxy?: boolean;
  vercel?: boolean;
}

type BodyResult = { kind: 'ok'; text: string } | { kind: 'too_large' } | { kind: 'invalid' };

type DeliveryResult = { ok: true } | { ok: false; timedOut: boolean };

type TimeoutError = Error & { readonly contactTimeout: true };

const statusByCode: Record<ContactErrorCode, number> = {
  invalid: 400,
  spam: 403,
  rate_limited: 429,
  unconfigured: 503,
  delivery_failed: 502,
  too_large: 413,
  unsupported: 415,
};

const allowedFetchSites = new Set(['same-origin', 'same-site', 'none']);
const unsafeHeaderValue = /[\u0000-\u001f\u007f]/;
const telegramTokenPattern = /^[A-Za-z0-9:_-]{1,256}$/;
const MAX_CHAT_ID_LENGTH = 128;

const defaultLimiterState: {
  limiter?: RateLimiter;
  signature?: string;
} = {};

function environment(): ContactHandlerEnvironment {
  return process.env;
}

function responseFor(code: ContactErrorCode, headers?: HeadersInit, statusOverride?: number) {
  return Response.json(
    { ok: false, code },
    {
      status: statusOverride ?? statusByCode[code],
      headers,
    },
  );
}

function successResponse() {
  return Response.json({ ok: true }, { status: 200 });
}

function configuredTelegram(env: ContactHandlerEnvironment) {
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = env.TELEGRAM_CHAT_ID?.trim();
  if (
    !token ||
    !chatId ||
    !telegramTokenPattern.test(token) ||
    chatId.length > MAX_CHAT_ID_LENGTH ||
    unsafeHeaderValue.test(chatId)
  ) {
    return undefined;
  }
  return { token, chatId };
}

function limiterSignature(env: ContactHandlerEnvironment) {
  return `${env.UPSTASH_REDIS_REST_URL ?? ''}\u0000${env.UPSTASH_REDIS_REST_TOKEN ? 'configured' : ''}`;
}

function defaultRateLimiter(
  env: ContactHandlerEnvironment,
  fetchImpl: typeof fetch,
  now?: () => number,
) {
  if (now) {
    return createRateLimiter({
      fetchImpl,
      now,
      upstashUrl: env.UPSTASH_REDIS_REST_URL,
      upstashToken: env.UPSTASH_REDIS_REST_TOKEN,
    });
  }
  const signature = limiterSignature(env);
  if (!defaultLimiterState.limiter || defaultLimiterState.signature !== signature) {
    defaultLimiterState.limiter = createRateLimiter({
      fetchImpl,
      upstashUrl: env.UPSTASH_REDIS_REST_URL,
      upstashToken: env.UPSTASH_REDIS_REST_TOKEN,
    });
    defaultLimiterState.signature = signature;
  }
  return defaultLimiterState.limiter;
}

/** Reset the process-local singleton, primarily useful for isolated server tests. */
export function resetContactRateLimiter() {
  defaultLimiterState.limiter = undefined;
  defaultLimiterState.signature = undefined;
}

function validIp(value: string | null) {
  if (!value) return undefined;
  const candidate = value.trim();
  // x-real-ip and Vercel's platform header must be a single address. Never
  // select one item from an attacker-controlled comma-separated list.
  if (!candidate || candidate.includes(',') || unsafeHeaderValue.test(candidate)) return undefined;
  if (!/^\[?[0-9a-f:.]+\]?$/i.test(candidate)) return undefined;
  const unbracketed = candidate.replace(/^\[|\]$/g, '');
  const parts = unbracketed.split(':');
  const looksLikeIpv4 = parts.length === 1 && /^\d{1,3}(?:\.\d{1,3}){3}$/.test(unbracketed);
  if (looksLikeIpv4 && unbracketed.split('.').some((part) => Number(part) > 255)) return undefined;
  if (looksLikeIpv4) return unbracketed;
  if (parts.length > 1 && parts.every((part) => /^[0-9a-f]*$/i.test(part)) && parts.length <= 8) {
    return unbracketed.toLowerCase();
  }
  return undefined;
}

/**
 * Resolve an address only from headers controlled by an explicitly trusted
 * reverse proxy or by Vercel. With no trusted address, all callers use the
 * bounded `unknown` bucket instead of an arbitrary client-provided header.
 */
export function resolveClientAddress(request: Request, options: ClientAddressOptions = {}): string {
  const vercel = options.vercel ?? process.env.VERCEL === '1';
  const trustProxy = options.trustProxy ?? process.env.CONTACT_TRUST_PROXY === '1';
  if (vercel) {
    const vercelAddress = validIp(request.headers.get('x-vercel-forwarded-for'));
    if (vercelAddress) return vercelAddress;
  }
  if (trustProxy) {
    const proxyAddress = validIp(request.headers.get('x-real-ip'));
    if (proxyAddress) return proxyAddress;
  }
  return 'unknown';
}

/**
 * Use browser Fetch Metadata when supplied, without tying the endpoint to a
 * production hostname. Origin is compared with the request's actual origin,
 * so Vercel previews and custom domains work alike.
 */
export function hasAllowedRequestOrigin(request: Request): boolean {
  const fetchSite = request.headers.get('sec-fetch-site')?.trim().toLowerCase();
  if (fetchSite && !allowedFetchSites.has(fetchSite)) return false;

  const origin = request.headers.get('origin')?.trim();
  if (!origin) return true;
  if (origin === 'null') return false;
  try {
    const requestOrigin = new URL(request.url).origin;
    // A trusted proxy can expose a public origin while the runtime sees an
    // internal host. Fetch Metadata still proves a browser same-origin request.
    return new URL(origin).origin === requestOrigin || fetchSite === 'same-origin';
  } catch {
    return false;
  }
}

function contentTypeIsJson(request: Request) {
  const contentType = request.headers.get('content-type');
  if (!contentType) return false;
  return contentType.split(';', 1)[0]?.trim().toLowerCase() === 'application/json';
}

async function readBoundedBody(request: Request, maxBytes: number): Promise<BodyResult> {
  const contentLength = request.headers.get('content-length')?.trim();
  if (contentLength && /^\d+$/.test(contentLength)) {
    const length = Number(contentLength);
    if (!Number.isSafeInteger(length) || length > maxBytes) return { kind: 'too_large' };
  }

  if (!request.body) return { kind: 'ok', text: '' };
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const item = await reader.read();
      if (item.done) break;
      const chunk = item.value;
      if (!(chunk instanceof Uint8Array)) return { kind: 'invalid' };
      total += chunk.byteLength;
      if (total > maxBytes) {
        void reader.cancel().catch(() => undefined);
        return { kind: 'too_large' };
      }
      chunks.push(chunk);
    }
  } catch {
    return { kind: 'invalid' };
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return { kind: 'ok', text: new TextDecoder('utf-8', { fatal: true }).decode(bytes) };
  } catch {
    return { kind: 'invalid' };
  }
}

function parseContact(text: string): ContactData | undefined {
  if (!text) return undefined;
  let payload: unknown;
  try {
    payload = JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
  const parsed = contactSchema.safeParse(payload);
  return parsed.success ? parsed.data : undefined;
}

function timeoutError(): TimeoutError {
  const error = new Error('Contact upstream timeout') as TimeoutError;
  Object.defineProperty(error, 'contactTimeout', { value: true });
  return error;
}

function isTimeoutError(error: unknown): error is TimeoutError {
  return Boolean(
    error &&
      typeof error === 'object' &&
      'contactTimeout' in error &&
      (error as { contactTimeout?: unknown }).contactTimeout === true,
  );
}

async function deliverToTelegram(
  telegram: { token: string; chatId: string },
  text: string,
  fetchImpl: typeof fetch,
  timeoutMs: number,
): Promise<DeliveryResult> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const endpoint = `https://api.telegram.org/bot${telegram.token}/sendMessage`;
  const request = Promise.resolve().then(() =>
    fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: telegram.chatId,
        text,
        link_preview_options: { is_disabled: true },
      }),
      signal: controller.signal,
      redirect: 'error',
      cache: 'no-store',
    }),
  );
  const timeout = new Promise<Response>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort(timeoutError());
      reject(timeoutError());
    }, timeoutMs);
  });

  try {
    const response = await Promise.race([request, timeout]);
    if (!response.ok) return { ok: false, timedOut: false };
    let payload: unknown;
    try {
      payload = await response.json();
    } catch {
      return { ok: false, timedOut: false };
    }
    if (!payload || typeof payload !== 'object' || (payload as { ok?: unknown }).ok !== true) {
      return { ok: false, timedOut: false };
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, timedOut: isTimeoutError(error) };
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

function normalizeTimeout(value: number | undefined) {
  return Number.isFinite(value) && value !== undefined && value > 0
    ? Math.min(value, 30_000)
    : TELEGRAM_TIMEOUT_MS;
}

async function processContactRequest(
  request: Request,
  options: ContactHandlerOptions,
): Promise<Response> {
  if (request.method.toUpperCase() !== 'POST') return responseFor('unsupported');
  if (!hasAllowedRequestOrigin(request)) return responseFor('spam');
  if (!contentTypeIsJson(request)) return responseFor('unsupported');

  const maxBytes =
    Number.isSafeInteger(options.maxBodyBytes) &&
    options.maxBodyBytes !== undefined &&
    options.maxBodyBytes > 0
      ? options.maxBodyBytes
      : MAX_CONTACT_BODY_BYTES;
  const body = await readBoundedBody(request, maxBytes);
  if (body.kind === 'too_large') return responseFor('too_large');
  if (body.kind === 'invalid') return responseFor('invalid');

  const data = parseContact(body.text);
  if (!data) return responseFor('invalid');
  if (data.website?.trim()) return responseFor('spam');

  const env = options.env ?? environment();
  const telegram = configuredTelegram(env);
  if (!telegram) return responseFor('unconfigured');

  const fetchImpl = options.fetchImpl ?? fetch;
  const limiter = options.rateLimiter ?? defaultRateLimiter(env, fetchImpl, options.now);
  let decision: RateLimitDecision;
  try {
    decision = await limiter.check(
      resolveClientAddress(request, {
        trustProxy: options.trustProxy ?? env.CONTACT_TRUST_PROXY === '1',
        vercel: options.vercel ?? env.VERCEL === '1',
      }),
    );
  } catch {
    // A limiter failure must not turn into an unbounded send endpoint.
    return responseFor('delivery_failed', { 'retry-after': '60' }, 503);
  }
  if (!decision.allowed) {
    if ('unavailable' in decision && decision.unavailable) {
      return responseFor('delivery_failed', { 'retry-after': '60' }, 503);
    }
    if (!('retryAfterSeconds' in decision))
      return responseFor('delivery_failed', { 'retry-after': '60' }, 503);
    return responseFor('rate_limited', {
      'retry-after': String(Math.max(1, Math.ceil(decision.retryAfterSeconds))),
    });
  }

  const text = formatContact(data, 'ru');
  if (text.length > MAX_TELEGRAM_TEXT_CHARS) return responseFor('too_large');
  const delivery = await deliverToTelegram(
    telegram,
    text,
    fetchImpl,
    normalizeTimeout(options.telegramTimeoutMs),
  );
  if (!delivery.ok) {
    return responseFor('delivery_failed', delivery.timedOut ? { 'retry-after': '30' } : undefined);
  }
  return successResponse();
}

export async function handleContactRequest(
  request: Request,
  options: ContactHandlerOptions = {},
): Promise<Response> {
  try {
    return await processContactRequest(request, options);
  } catch {
    // Keep unexpected errors generic and never expose upstream credentials or
    // user data. The endpoint must not claim a successful delivery.
    return responseFor('delivery_failed');
  }
}
