import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/refresh/route";
import refresh from "@/app/refresh/actions";

vi.mock("@/app/refresh/actions", () => ({ default: vi.fn() }));

beforeEach(() => vi.stubEnv("VALID_TOKEN", "test-refresh-token"));

describe("refresh route", () => {
  it.each(["", "?token=wrong-token", "?token=test-refresh-token&token=test-refresh-token"])(
    "denies a missing, incorrect or repeated token (%s)",
    async (query) => {
      const response = await GET(new Request(`https://example.com/refresh${query}`));
      expect(response.status).toBe(303);
      expect(response.headers.get("location")).toBe("https://example.com/refresh/result?status=denied");
      expect(refresh).not.toHaveBeenCalled();
    },
  );

  it("denies requests when the server token is not configured", async () => {
    vi.stubEnv("VALID_TOKEN", "");
    const response = await GET(new Request("https://example.com/refresh?token="));
    expect(response.headers.get("location")).toContain("status=denied");
    expect(refresh).not.toHaveBeenCalled();
  });

  it("refreshes everything and redirects without the token", async () => {
    const response = await GET(new Request("https://example.com/refresh?token=test-refresh-token"));
    expect(refresh).toHaveBeenCalledExactlyOnceWith([]);
    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("https://example.com/refresh/result?status=success");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("referrer-policy")).toBe("no-referrer");
  });

  it.each([
    ["tags=%2F%2Cnavigation", ["/", "navigation"]],
    ["tags=%2F&tags=navigation", ["/", "navigation"]],
    ["tags=", []],
  ])("passes selected tags (%s)", async (query, expected) => {
    await GET(new Request(`https://example.com/refresh?token=test-refresh-token&${query}`));
    expect(refresh).toHaveBeenCalledExactlyOnceWith(expected);
  });

  it("does not redirect to success when refresh fails", async () => {
    vi.mocked(refresh).mockRejectedValueOnce(new Error("Refresh failed"));
    await expect(GET(new Request("https://example.com/refresh?token=test-refresh-token")))
      .rejects.toThrow("Refresh failed");
  });
});
