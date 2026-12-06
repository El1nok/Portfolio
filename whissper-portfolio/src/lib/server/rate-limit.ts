import { createHash } from 'node:crypto';

export const RATE_LIMIT_MAX_REQUESTS = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
export const RATE_LIMIT_RETRY_AFTER_SECONDS = Math.ceil(RATE_LIMIT_WINDOW_MS / 1000);
const DEFAULT_MAX_ENTRIES = 10_000;
const DEFAULT_DISTRIBUTED_TIMEOUT_MS = 1_500;

export type RateLimitUnavailable = { allowed: false; unavailable: true };
export type RateLimitDecision =
  { allowed: true } | { allowed: false; retryAfterSeconds: number } | RateLimitUnavailable;

export interface RateLimiter {
  check(key: string): Promise<RateLimitDecision>;
}

export interface RateLimiterOptions {
  maxRequests?: number;
  windowMs?: number;
  maxEntries?: number;
  now?: () => number;
  fetchImpl?: typeof fetch;
  upstashUrl?: string;
  upstashToken?: string;
  distributedTimeoutMs?: number;
}

type Bucket = { count: number; resetAt: number };
type RedisResponse = { result?: unknown; error?: unknown };

function positiveInteger(value: number | undefined, fallback: number) {
  return Number.isSafeInteger(value) && value !== undefined && value > 0 ? value : fallback;
}

function digestKey(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

function validUpstashUrl(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return undefined;
    return url.toString().replace(/\/$/, '');
  } catch {
    return undefined;
  }
}

function toInteger(value: unknown) {
  if (typeof value === 'number' && Number.isSafeInteger(value)) return value;
  if (typeof value === 'string' && /^-?\d+$/.test(value)) return Number(value);
  return undefined;
}

type DistributedResult = { count: number; ttlMs?: number };

function parseDistributedResult(value: unknown): DistributedResult | undefined {
  if (Array.isArray(value)) {
    const count = toInteger(value[0]);
    const ttlMs = toInteger(value[1]);
    if (count === undefined || count < 1) return undefined;
    return { count, ttlMs };
  }
  const count = toInteger(value);
  return count !== undefined && count > 0 ? { count } : undefined;
}

/**
 * A bounded fixed-window limiter. A configured Upstash REST endpoint is used
 * with one atomic EVAL command. If Redis is entirely unconfigured, requests
 * use the bounded process-local limiter; a configured but unavailable backend
 * returns `unavailable` so callers can fail closed.
 */
export function createRateLimiter(options: RateLimiterOptions = {}): RateLimiter {
  const maxRequests = positiveInteger(options.maxRequests, RATE_LIMIT_MAX_REQUESTS);
  const windowMs = positiveInteger(options.windowMs, RATE_LIMIT_WINDOW_MS);
  const maxEntries = positiveInteger(options.maxEntries, DEFAULT_MAX_ENTRIES);
  const distributedTimeoutMs = positiveInteger(
    options.distributedTimeoutMs,
    DEFAULT_DISTRIBUTED_TIMEOUT_MS,
  );
  const now = options.now ?? Date.now;
  const fetchImpl = options.fetchImpl ?? fetch;
  const rawUpstashUrl = options.upstashUrl?.trim();
  const rawUpstashToken = options.upstashToken?.trim();
  const upstashUrl = validUpstashUrl(rawUpstashUrl);
  const upstashToken = rawUpstashToken || undefined;
  const distributedConfigured = Boolean(rawUpstashUrl || rawUpstashToken);
  const distributedInvalid = distributedConfigured && (!upstashUrl || !upstashToken);
  const buckets = new Map<string, Bucket>();

  const prune = (at: number) => {
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= at) buckets.delete(key);
    }
    while (buckets.size >= maxEntries) {
      const oldest = buckets.keys().next().value as string | undefined;
      if (oldest === undefined) break;
      buckets.delete(oldest);
    }
  };

  const checkLocal = (key: string): RateLimitDecision => {
    const at = now();
    let bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= at) {
      prune(at);
      bucket = { count: 0, resetAt: at + windowMs };
      buckets.set(key, bucket);
    }
    bucket.count += 1;
    if (bucket.count > maxRequests) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - at) / 1000)),
      };
    }
    return { allowed: true };
  };

  const checkDistributed = async (key: string): Promise<RateLimitDecision | undefined> => {
    if (distributedInvalid) return { allowed: false, unavailable: true };
    if (!upstashUrl || !upstashToken) return undefined;

    const controller = new AbortController();
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const redisKey = `whissper:contact:rate:v1:${digestKey(key)}`;
    const script =
      "local count = redis.call('INCR', KEYS[1]); " +
      "if count == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]); end; " +
      "return {count, redis.call('PTTL', KEYS[1])}";

    const responsePromise = Promise.resolve().then(() =>
      fetchImpl(upstashUrl, {
        method: 'POST',
        headers: {
          authorization: `Bearer ${upstashToken}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify(['EVAL', script, '1', redisKey, String(windowMs)]),
        signal: controller.signal,
        redirect: 'error',
        cache: 'no-store',
      }),
    );
    const timeoutPromise = new Promise<Response>((_, reject) => {
      timeout = setTimeout(() => {
        controller.abort();
        reject(new Error('Rate limiter timeout'));
      }, distributedTimeoutMs);
    });

    try {
      const response = await Promise.race([responsePromise, timeoutPromise]);
      if (!response.ok) return { allowed: false, unavailable: true };
      const payload = (await response.json()) as RedisResponse;
      if (payload.error !== undefined) return { allowed: false, unavailable: true };
      const distributed = parseDistributedResult(payload.result);
      if (!distributed) return { allowed: false, unavailable: true };
      if (distributed.count > maxRequests) {
        const retryAfterSeconds =
          distributed.ttlMs && distributed.ttlMs > 0
            ? Math.max(1, Math.ceil(distributed.ttlMs / 1000))
            : Math.max(1, Math.ceil(windowMs / 1000));
        return { allowed: false, retryAfterSeconds };
      }
      return { allowed: true };
    } catch {
      return { allowed: false, unavailable: true };
    } finally {
      clearTimeout(timeout);
    }
  };

  return {
    async check(key: string) {
      const distributed = await checkDistributed(key);
      return distributed ?? checkLocal(key);
    },
  };
}
