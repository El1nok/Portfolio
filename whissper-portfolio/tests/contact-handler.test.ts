import { afterEach, describe, expect, it, vi } from 'vitest';
import { HEAD, OPTIONS, POST } from '@/app/api/contact/route';
import {
  handleContactRequest,
  MAX_CONTACT_BODY_BYTES,
  resetContactRateLimiter,
} from '@/lib/server/contact-handler';
import {
  createRateLimiter,
  RATE_LIMIT_MAX_REQUESTS,
  RATE_LIMIT_RETRY_AFTER_SECONDS,
  RATE_LIMIT_WINDOW_MS,
} from '@/lib/server/rate-limit';

const origin = 'https://portfolio.example';
const endpoint = `${origin}/api/contact`;
const token = '123456:fake-telegram-test-token';
const chatId = '-100000000001';
const env = { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId };
const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`;
const contact = {
  name: 'Test Client',
  contact: 'client@example.com',
  type: 'web',
  budget: '',
  description: 'I would like a small portfolio site.',
  deadline: '',
  consent: true,
};

function post(body = JSON.stringify(contact), headers: Record<string, string> = {}) {
  return new Request(endpoint, {
    method: 'POST',
    body,
    headers: { 'content-type': 'application/json', ...headers },
  });
}

function setup() {
  const fetchImpl = vi.fn<typeof fetch>().mockImplementation(async () => Response.json({ ok: true }));
  const options = { env, fetchImpl, trustProxy: false, vercel: false };
  return { fetchImpl, options };
}

async function expectError(response: Response, status: number, code: string) {
  expect(response.status).toBe(status);
  expect(await response.json()).toEqual({ ok: false, code });
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  resetContactRateLimiter();
});

describe('contact route', () => {
  it('delegates POST and returns success only after Telegram confirms delivery', async () => {
    const { fetchImpl } = setup();
    for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value);
    vi.stubEnv('UPSTASH_REDIS_REST_URL', undefined);
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', undefined);
    vi.stubGlobal('fetch', fetchImpl);

    const response = await POST(post(undefined, { origin, 'sec-fetch-site': 'same-origin' }));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe(telegramUrl);
    expect(init).toMatchObject({
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      cache: 'no-store',
      redirect: 'error',
    });
    expect(JSON.parse(String(init?.body))).toEqual({
      chat_id: chatId,
      text: expect.stringContaining(contact.description),
      link_preview_options: { is_disabled: true },
    });
  });

  it('handles OPTIONS and HEAD without a body, CORS grants, or delivery', async () => {
    const { fetchImpl } = setup();
    vi.stubGlobal('fetch', fetchImpl);

    for (const [response, status] of [
      [OPTIONS(), 204],
      [HEAD(), 405],
    ] as const) {
      expect(response.status).toBe(status);
      expect(response.headers.get('allow')).toBe('OPTIONS, POST');
      expect(response.headers.has('access-control-allow-origin')).toBe(false);
      expect(await response.text()).toBe('');
    }
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe('contact handler', () => {
  it.each(['{broken JSON', JSON.stringify({ ...contact, consent: false })])(
    'rejects malformed or invalid input without delivery (%s)',
    async (body) => {
      const { fetchImpl, options } = setup();
      await expectError(await handleContactRequest(post(body), options), 400, 'invalid');
      expect(fetchImpl).not.toHaveBeenCalled();
    },
  );

  it('rejects a filled honeypot without delivery', async () => {
    const { fetchImpl, options } = setup();
    const request = post(JSON.stringify({ ...contact, website: 'filled' }));
    await expectError(await handleContactRequest(request, options), 403, 'spam');
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  const disallowedOrigins: Record<string, string>[] = [
    { origin: 'https://other.example' },
    { origin: 'null' },
    { origin, 'sec-fetch-site': 'cross-site' },
  ];

  it.each(disallowedOrigins)('rejects disallowed origin metadata (%j)', async (headers) => {
    const { fetchImpl, options } = setup();
    await expectError(await handleContactRequest(post(undefined, headers), options), 403, 'spam');
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('rejects unsupported methods and media types', async () => {
    const { fetchImpl, options } = setup();
    await expectError(await handleContactRequest(new Request(endpoint), options), 415, 'unsupported');
    const plainText = post(undefined, { 'content-type': 'text/plain' });
    await expectError(await handleContactRequest(plainText, options), 415, 'unsupported');
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('rejects both an oversized declared length and an oversized UTF-8 body', async () => {
    const { fetchImpl, options } = setup();
    const declaredTooLarge = post(undefined, { 'content-length': String(MAX_CONTACT_BODY_BYTES + 1) });
    await expectError(await handleContactRequest(declaredTooLarge, options), 413, 'too_large');

    const body = JSON.stringify({ ...contact, description: 'я'.repeat(MAX_CONTACT_BODY_BYTES / 2) });
    const actualTooLarge = post(body);
    await expectError(await handleContactRequest(actualTooLarge, options), 413, 'too_large');
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('returns unconfigured when delivery credentials are missing or invalid', async () => {
    const { fetchImpl, options } = setup();
    for (const config of [
      {},
      { TELEGRAM_BOT_TOKEN: token },
      { ...env, TELEGRAM_BOT_TOKEN: 'bad/token' },
    ]) {
      await expectError(
        await handleContactRequest(post(), { ...options, env: config }),
        503,
        'unconfigured',
      );
    }
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it.each([
    ['HTTP error', () => new Response(telegramUrl, { status: 500 })],
    ['Telegram rejection', () => Response.json({ ok: false, description: telegramUrl })],
    ['malformed response', () => new Response(telegramUrl)],
    ['redirect', () => Response.redirect('https://other.example', 307)],
    [
      'fetch rejection',
      () => {
        throw new Error(telegramUrl);
      },
    ],
  ] as const)('reports %s without leaking Telegram credentials', async (_label, respond) => {
    const { fetchImpl, options } = setup();
    fetchImpl.mockImplementation(async () => respond());

    const response = await handleContactRequest(post(), options);

    await expectError(response, 502, 'delivery_failed');
    expect(JSON.stringify([...response.headers])).not.toContain(token);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it('aborts a timed-out delivery and supplies a retry hint', async () => {
    vi.useFakeTimers();
    const { fetchImpl, options } = setup();
    const started = Promise.withResolvers<AbortSignal | null | undefined>();
    fetchImpl.mockImplementation((_url, init) => {
      started.resolve(init?.signal);
      return new Promise<Response>(() => {});
    });
    const telegramTimeoutMs = 50;
    const pending = handleContactRequest(post(), { ...options, telegramTimeoutMs });
    const signal = await started.promise;

    await vi.advanceTimersByTimeAsync(telegramTimeoutMs);

    const response = await pending;
    await expectError(response, 502, 'delivery_failed');
    expect(response.headers.get('retry-after')).toBe('30');
    expect(signal?.aborted).toBe(true);
  });

  it('enforces the rate limit until the fixed window expires', async () => {
    const { fetchImpl, options } = setup();
    let now = 0;
    const rateLimiter = createRateLimiter({ now: () => now, fetchImpl });
    const submit = () => handleContactRequest(post(), { ...options, rateLimiter });
    for (let i = 0; i < RATE_LIMIT_MAX_REQUESTS; i++) {
      expect(await (await submit()).json()).toEqual({ ok: true });
    }

    const blocked = await submit();
    await expectError(blocked, 429, 'rate_limited');
    expect(blocked.headers.get('retry-after')).toBe(String(RATE_LIMIT_RETRY_AFTER_SECONDS));
    expect(fetchImpl).toHaveBeenCalledTimes(RATE_LIMIT_MAX_REQUESTS);

    now += RATE_LIMIT_WINDOW_MS;
    expect((await submit()).status).toBe(200);
    expect(fetchImpl).toHaveBeenCalledTimes(RATE_LIMIT_MAX_REQUESTS + 1);
  });

  it('does not send to Telegram if the configured rate limiter is unavailable', async () => {
    const { fetchImpl, options } = setup();
    const upstashUrl = 'https://redis.example';
    fetchImpl.mockImplementation(async () => new Response(null, { status: 503 }));
    const response = await handleContactRequest(post(), {
      ...options,
      env: { ...env, UPSTASH_REDIS_REST_URL: upstashUrl, UPSTASH_REDIS_REST_TOKEN: 'fake-redis-token' },
    });

    await expectError(response, 503, 'delivery_failed');
    expect(response.headers.get('retry-after')).toBe('60');
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(fetchImpl.mock.calls[0][0]).toBe(upstashUrl);
  });
});
