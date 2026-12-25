/**
 * OTP storage with a Redis-first, memory-fallback design.
 *
 * - When REDIS_URL is set and reachable, codes live in Redis so every server
 *   instance sees them.
 * - Otherwise (local dev, or Redis down) codes live in process memory.
 * - A Redis error during an operation also falls back to memory, so OTP login
 *   keeps working instead of hanging on a dead connection.
 */
import Redis from "ioredis";

export type OtpStore = {
  backend: "redis" | "memory";
  set(email: string, otp: string, ttlSeconds: number): Promise<void>;
  get(email: string): Promise<string | null>;
  del(email: string): Promise<void>;
};

const keyFor = (email: string) => `otp:${email.trim().toLowerCase()}`;

export function generateOtp(random: () => number = Math.random): string {
  return Math.floor(100000 + random() * 900000).toString();
}

export function createMemoryOtpStore(now: () => number = () => Date.now()) {
  const items = new Map<string, { otp: string; expires: number }>();

  const store: OtpStore = {
    backend: "memory",
    async set(email, otp, ttlSeconds) {
      items.set(keyFor(email), { otp, expires: now() + ttlSeconds * 1000 });
    },
    async get(email) {
      const record = items.get(keyFor(email));
      if (!record) return null;
      if (record.expires <= now()) {
        items.delete(keyFor(email));
        return null;
      }
      return record.otp;
    },
    async del(email) {
      items.delete(keyFor(email));
    },
  };
  return store;
}

/** Wrap a Redis client with a memory fallback. */
export function createHybridOtpStore(client: Redis | null, now?: () => number): OtpStore {
  const memory = createMemoryOtpStore(now);
  if (!client) return memory;

  const store: OtpStore = {
    backend: "redis",
    async set(email, otp, ttlSeconds) {
      try {
        await client.setex(keyFor(email), ttlSeconds, otp);
      } catch {
        await memory.set(email, otp, ttlSeconds);
      }
    },
    async get(email) {
      try {
        return await client.get(keyFor(email));
      } catch {
        return memory.get(email);
      }
    },
    async del(email) {
      try {
        await client.del(keyFor(email));
      } catch {
        await memory.del(email);
      }
    },
  };
  return store;
}

export function createRedisClient(url: string): Redis {
  return new Redis(url, {
    lazyConnect: true,
    connectTimeout: 1000,
    maxRetriesPerRequest: 1,
    enableOfflineQueue: false,
    retryStrategy: () => null,
  });
}

let cached: Promise<OtpStore> | null = null;

/** Resolve the store once per server process. */
export function getOtpStore(): Promise<OtpStore> {
  if (!cached) cached = buildStore();
  return cached;
}

async function buildStore(): Promise<OtpStore> {
  const url = process.env.REDIS_URL;
  if (!url) return createMemoryOtpStore();
  const client = createRedisClient(url);
  try {
    await client.connect();
    await client.ping();
    return createHybridOtpStore(client);
  } catch {
    try {
      client.disconnect();
    } catch {
      // ignore
    }
    return createMemoryOtpStore();
  }
}

/** Test hook: forget the cached store. */
export function resetOtpStore(): void {
  cached = null;
}
