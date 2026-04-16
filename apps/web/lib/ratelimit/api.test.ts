/* @vitest-environment node */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.unmock("@domainstack/redis/ratelimit");

const { mockLimit, mockGetRateLimiter } = vi.hoisted(() => {
  const mockLimit = vi.fn();
  const mockGetRateLimiter = vi.fn();
  return { mockLimit, mockGetRateLimiter };
});

vi.mock("@domainstack/redis/ratelimit", () => ({
  getRateLimiter: mockGetRateLimiter,
  DEFAULT_RATE_LIMIT: { requests: 60, window: "1 m" },
}));

vi.mock("@vercel/functions", () => ({
  waitUntil: vi.fn(),
}));

import { SINGLE_USER_ID } from "@domainstack/auth/single-user";
import { checkRateLimit } from "./api";

function createMockRequest(): Request {
  return new Request("https://example.com/api/test");
}

describe("lib/ratelimit/api", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-16T12:00:00Z"));
    mockGetRateLimiter.mockReturnValue({ limit: mockLimit });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("checkRateLimit", () => {
    it("uses single-user ID as identifier", async () => {
      mockLimit.mockResolvedValueOnce({
        success: true,
        limit: 60,
        remaining: 55,
        reset: Date.now() + 60000,
        pending: Promise.resolve(),
      });

      const request = createMockRequest();
      await checkRateLimit(request);

      expect(mockLimit).toHaveBeenCalledWith(`api:test:${SINGLE_USER_ID}`);
    });

    it("allows request when under rate limit and returns headers", async () => {
      mockLimit.mockResolvedValueOnce({
        success: true,
        limit: 60,
        remaining: 55,
        reset: Date.now() + 60000,
        pending: Promise.resolve(),
      });

      const request = createMockRequest();
      const result = await checkRateLimit(request, {
        requests: 60,
        window: "1 m",
      });

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.info).toEqual({
          limit: 60,
          remaining: 55,
          reset: expect.any(Number),
        });
        expect(result.headers).toEqual({
          "X-RateLimit-Limit": "60",
          "X-RateLimit-Remaining": "55",
          "X-RateLimit-Reset": expect.any(String),
        });
      }
    });

    it("returns 429 response when rate limit exceeded", async () => {
      const resetTime = Date.now() + 30000;
      mockLimit.mockResolvedValueOnce({
        success: false,
        limit: 60,
        remaining: 0,
        reset: resetTime,
        pending: Promise.resolve(),
      });

      const request = createMockRequest();
      const result = await checkRateLimit(request);

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.status).toBe(429);
        const body = await result.error.json();
        expect(body.error).toBe("Rate limit exceeded");
        expect(body.retryAfter).toBe(30);
      }
    });

    it("accepts custom rate limit config", async () => {
      mockLimit.mockResolvedValueOnce({
        success: true,
        limit: 10,
        remaining: 9,
        reset: Date.now() + 60000,
        pending: Promise.resolve(),
      });

      const request = createMockRequest();
      const result = await checkRateLimit(request, {
        requests: 10,
        window: "1 m",
      });

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.info?.limit).toBe(10);
      }
    });

    it("allows request when Redis throws error (fail-open)", async () => {
      mockLimit.mockRejectedValueOnce(new Error("Redis connection error"));

      const request = createMockRequest();
      const result = await checkRateLimit(request);

      expect(result.success).toBe(true);
    });
  });
});
