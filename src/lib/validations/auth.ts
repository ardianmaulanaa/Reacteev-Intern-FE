import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email("Format email tidak valid"));
export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password wajib diisi"),
});
export const registerSchema = z.object({
  first_name: z.string().trim().min(3, "Nama minimal 3 karakter").max(100, "Nama maksimal 100 karakter"),
  email,
  password: z.string().min(8, "Password minimal 8 karakter").max(128, "Password maksimal 128 karakter"),
  nisn: z.string().regex(/^\d{10}$/, "NISN harus tepat 10 digit"),
  age: z.coerce.number().int("Umur harus bilangan bulat").min(14, "Umur minimal 14 tahun").max(21, "Umur maksimal 21 tahun"),
  jurusan: z.enum(["RPL", "TKJ", "DKV"], { error: "Pilih jurusan yang kamu minati" }),
});
export const registerFormSchema = registerSchema.extend({
  confirmPassword: z.string().min(1, "Ulangi password kamu"),
}).refine((data) => data.password === data.confirmPassword, {
  path: ["confirmPassword"], message: "Konfirmasi password tidak sama",
});
export type LoginInput = z.output<typeof loginSchema>;
export type RegisterInput = z.output<typeof registerSchema>;
