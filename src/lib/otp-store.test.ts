import { describe, expect, it } from "vitest";
import { createHybridOtpStore, createMemoryOtpStore, createRedisClient, generateOtp } from "./otp-store";

describe("generateOtp", () => {
  it("always returns six digits", () => {
    for (const r of [0, 0.5, 0.999999]) {
      expect(generateOtp(() => r)).toMatch(/^\d{6}$/);
    }
    expect(generateOtp(() => 0)).toBe("100000");
  });
});

describe("memory OTP store", () => {
  it("stores, reads, and deletes a code", async () => {
    const store = createMemoryOtpStore();
    await store.set("User@Example.com", "123456", 600);
    expect(await store.get("user@example.com")).toBe("123456");
    await store.del("user@example.com");
    expect(await store.get("user@example.com")).toBeNull();
  });

  it("expires a code after the TTL", async () => {
    let now = 1_000_000;
    const store = createMemoryOtpStore(() => now);
    await store.set("a@b.com", "654321", 600);
    now += 599_000;
    expect(await store.get("a@b.com")).toBe("654321");
    now += 2_000;
    expect(await store.get("a@b.com")).toBeNull();
  });

  it("returns null for an unknown email", async () => {
    const store = createMemoryOtpStore();
    expect(await store.get("nobody@example.com")).toBeNull();
  });
});

describe("hybrid OTP store", () => {
  it("uses memory when there is no Redis client", async () => {
    const store = createHybridOtpStore(null);
    expect(store.backend).toBe("memory");
    await store.set("a@b.com", "111111", 60);
    expect(await store.get("a@b.com")).toBe("111111");
  });

  it("falls back to memory when Redis is unreachable", async () => {
    const client = createRedisClient("redis://127.0.0.1:1");
    const store = createHybridOtpStore(client);
    await store.set("a@b.com", "222222", 60);
    expect(await store.get("a@b.com")).toBe("222222");
    try {
      client.disconnect();
    } catch {
      // ignore
    }
  });
});
