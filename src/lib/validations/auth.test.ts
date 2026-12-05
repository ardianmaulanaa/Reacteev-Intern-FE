import { describe, expect, it } from "vitest";
import { loginSchema, registerFormSchema, registerSchema } from "./auth";
const valid = { first_name: "Siswa Baru", email: "SISWA@example.com", password: "password-test", confirmPassword: "password-test", nisn: "0012345678", age: "16", jurusan: "RPL" };
describe("PPDB auth validation", () => {
  it("normalizes email and numeric age without losing leading NISN zeroes", () => {
    const result = registerFormSchema.parse(valid);
    expect(result.email).toBe("siswa@example.com");
    expect(result.age).toBe(16);
    expect(result.nisn).toBe("0012345678");
    expect(registerSchema.parse(result)).not.toHaveProperty("confirmPassword");
  });
  it.each([{ age: "13" }, { age: "22" }, { age: "16.5" }, { nisn: "1234" }, { jurusan: "IPA" }, { password: "short" }, { confirmPassword: "different" }, { email: "invalid" }])("rejects invalid registration %j", (patch) => {
    expect(registerFormSchema.safeParse({ ...valid, ...patch }).success).toBe(false);
  });
  it("requires credentials while allowing existing short login passwords", () => {
    expect(loginSchema.safeParse({ email: "siswa@example.com", password: "" }).success).toBe(false);
    expect(loginSchema.parse({ email: " SISWA@example.com ", password: "short" }).email).toBe("siswa@example.com");
  });
});
