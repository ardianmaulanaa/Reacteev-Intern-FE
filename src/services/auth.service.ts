import type { LoginInput, RegisterInput } from "@/lib/validations/auth";

type AuthResult = { success: boolean; message: string; errors?: { field: string; message: string }[] };
export class AuthError extends Error {
  constructor(message: string, public fields: Record<string, string> = {}) { super(message); }
}
export async function submitAuth(action: "login" | "register", values: LoginInput | RegisterInput) {
  let response: Response;
  try {
    response = await fetch(`/api/auth/${action}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values), credentials: "same-origin", signal: AbortSignal.timeout(15_000),
    });
  } catch { throw new AuthError("Tidak dapat terhubung. Periksa koneksi lalu coba lagi."); }
  let result: AuthResult;
  try { result = await response.json(); } catch { throw new AuthError("Respons server tidak valid. Silakan coba lagi."); }
  if (!response.ok || result.success !== true) {
    const fields = Array.isArray(result.errors) ? Object.fromEntries(result.errors.filter((e) => typeof e.field === "string" && typeof e.message === "string").map((e) => [e.field, e.message])) : {};
    throw new AuthError(result.message || "Permintaan gagal. Silakan coba lagi.", fields);
  }
  return result;
}
