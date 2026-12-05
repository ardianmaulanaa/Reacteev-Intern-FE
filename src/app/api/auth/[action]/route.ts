import { NEXT_PUBLIC_API_URL } from "@/constant/env";
import { loginSchema, registerSchema } from "@/lib/validations/auth";

// Proxy same-origin agar cookie HttpOnly dari backend diterima browser.
export async function POST(request: Request, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;
  if (action !== "login" && action !== "register") {
    return Response.json({ success: false, message: "Endpoint tidak ditemukan" }, { status: 404 });
  }
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ success: false, message: "Asal permintaan tidak diizinkan" }, { status: 403 });
  }
  let body: unknown;
  try { body = await request.json(); } catch {
    return Response.json({ success: false, message: "Data permintaan tidak valid" }, { status: 400 });
  }
  const parsed = (action === "login" ? loginSchema : registerSchema).safeParse(body);
  if (!parsed.success) {
    return Response.json({ success: false, message: "Periksa kembali data kamu", errors: parsed.error.issues.map((issue) => ({ field: issue.path.join("."), message: issue.message })) }, { status: 400 });
  }
  try {
    const upstream = await fetch(`${(process.env.API_URL ?? NEXT_PUBLIC_API_URL).replace(/\/$/, "")}/auth/${action}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data), cache: "no-store", signal: AbortSignal.timeout(10_000),
    });
    const result = await upstream.json();
    const headers = new Headers({ "Cache-Control": "no-store" });
    if (upstream.ok) {
      for (const cookie of upstream.headers.getSetCookie()) headers.append("Set-Cookie", cookie);
    }
    return Response.json(result, { status: upstream.status, headers });
  } catch {
    return Response.json({ success: false, message: "Layanan akun belum dapat dihubungi. Silakan coba lagi." }, { status: 502 });
  }
}
