import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";
const ctx = (action: string) => ({ params: Promise.resolve({ action }) });
function request(body: unknown, origin = "http://localhost:3000") {
  return new Request("http://localhost:3000/api/auth/login", { method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify(body) });
}
afterEach(() => vi.unstubAllGlobals());
describe("auth proxy", () => {
  it("validates requests and rejects cross-origin login attempts before calling backend", async () => {
    const fetch = vi.fn(); vi.stubGlobal("fetch", fetch);
    expect((await POST(request({}), ctx("login"))).status).toBe(400);
    expect((await POST(request({}, "https://other.example"), ctx("login"))).status).toBe(403);
    expect((await POST(request({}), ctx("unknown"))).status).toBe(404);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("preserves HttpOnly session cookie and backend authentication errors", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(Response.json({ success: true }, { headers: { "Set-Cookie": "session=test; HttpOnly; Path=/; SameSite=Lax" } })).mockResolvedValueOnce(Response.json({ success: false, message: "Email atau password salah" }, { status: 401 })));
    const body = { email: "siswa@example.com", password: "test-password" };
    const success = await POST(request(body), ctx("login"));
    expect(success.headers.get("set-cookie")).toContain("HttpOnly");
    expect(success.headers.get("cache-control")).toBe("no-store");
    const failure = await POST(request(body), ctx("login"));
    expect(failure.status).toBe(401);
    expect((await failure.json()).message).toBe("Email atau password salah");
  });
  it("returns a useful error when backend is unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect((await POST(request({ email: "siswa@example.com", password: "test" }), ctx("login"))).status).toBe(502);
  });
});
