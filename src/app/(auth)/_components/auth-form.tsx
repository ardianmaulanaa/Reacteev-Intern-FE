"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema, registerFormSchema, registerSchema } from "@/lib/validations/auth";
import { AuthError, submitAuth } from "@/services/auth.service";
import { ROUTES } from "@/constant/routes";
import { toast } from "sonner";

type Props = { mode: "login" | "register"; registered?: boolean };
export function AuthForm({ mode, registered = false }: Props) {
  const isRegister = mode === "register";
  const router = useRouter();
  const lock = useRef(false);
  const [pending, setPending] = useState(false);
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const parsed = (isRegister ? registerFormSchema : loginSchema).safeParse(values);
    setErrors({}); setMessage("");
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      const first = form.elements.namedItem(Object.keys(next)[0]);
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    lock.current = true; setPending(true);
    try {
      await submitAuth(mode, isRegister ? registerSchema.parse(parsed.data) : loginSchema.parse(parsed.data));
      if (isRegister) {
        router.replace(`${ROUTES.login}?registered=1`);
      } else {
        toast.success("Berhasil masuk. Selamat datang!");
        router.replace(ROUTES.files); router.refresh();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Terjadi kesalahan. Silakan coba lagi.");
      if (error instanceof AuthError) setErrors(error.fields);
    } finally { lock.current = false; setPending(false); }
  }

  function field(name: string, label: string, options: { type?: string; placeholder?: string; autoComplete?: string; hint?: string; maxLength?: number; min?: number; max?: number } = {}) {
    const password = options.type === "password";
    return <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <div className="relative">
        <Input id={name} name={name} required type={password && visible ? "text" : options.type ?? "text"} placeholder={options.placeholder} autoComplete={options.autoComplete} maxLength={options.maxLength} min={options.min} max={options.max} inputMode={name === "nisn" ? "numeric" : undefined} aria-invalid={!!errors[name]} aria-describedby={`${name}-help ${name}-error`} className={`h-11 bg-white text-base ${password ? "pr-12" : ""}`} />
        {password && <button type="button" aria-label={visible ? "Sembunyikan password" : "Tampilkan password"} aria-pressed={visible} onClick={() => setVisible(!visible)} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-md text-slate-500 focus-visible:outline-2 focus-visible:outline-red-600">{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button>}
      </div>
      {options.hint && <p id={`${name}-help`} className="text-sm text-slate-500">{options.hint}</p>}
      {errors[name] && <p id={`${name}-error`} className="text-sm text-red-700">{errors[name]}</p>}
    </div>;
  }

  return <>
    <div className="mb-8">
      <p className="mb-2 text-sm font-semibold text-red-700">{isRegister ? "PENDAFTARAN AKUN" : "PORTAL CALON SISWA"}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950">{isRegister ? "Buat akun PPDB" : "Selamat datang kembali"}</h2>
      <p className="mt-3 text-base leading-6 text-slate-500">{isRegister ? "Lengkapi data berikut untuk memulai pendaftaranmu." : "Masuk dengan akunmu untuk melanjutkan proses PPDB."}</p>
    </div>
    {registered && <div role="status" className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">Akun berhasil dibuat. Silakan masuk dengan email dan password kamu.</div>}
    <form onSubmit={submit} noValidate aria-busy={pending}>
      <fieldset disabled={pending} className="space-y-5 disabled:opacity-70">
        <legend className="sr-only">{isRegister ? "Data pendaftaran akun" : "Kredensial login"}</legend>
        {isRegister && field("first_name", "Nama lengkap", { autoComplete: "name", placeholder: "Nama sesuai dokumen sekolah", maxLength: 100 })}
        {field("email", "Alamat email", { type: "email", autoComplete: "email", placeholder: "nama@email.com" })}
        {isRegister && <div className="grid gap-5 sm:grid-cols-[1.4fr_1fr]">
          {field("nisn", "NISN", { placeholder: "10 digit NISN", maxLength: 10 })}
          {field("age", "Umur", { type: "number", placeholder: "14–21 tahun", min: 14, max: 21 })}
        </div>}
        {isRegister && <div className="space-y-2">
          <Label htmlFor="jurusan">Pilihan jurusan</Label>
          <div className="relative"><select id="jurusan" name="jurusan" defaultValue="" required aria-invalid={!!errors.jurusan} aria-describedby="jurusan-error" className="h-11 w-full appearance-none rounded-md border border-input bg-white px-3 pr-10 text-base focus-visible:outline-2 focus-visible:outline-red-600"><option value="" disabled>Pilih jurusan</option><option value="RPL">RPL — Rekayasa Perangkat Lunak</option><option value="TKJ">TKJ — Teknik Komputer dan Jaringan</option><option value="DKV">DKV — Desain Komunikasi Visual</option></select><ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-3 top-3 text-slate-500" /></div>
          {errors.jurusan && <p id="jurusan-error" className="text-sm text-red-700">{errors.jurusan}</p>}
        </div>}
        {field("password", "Password", { type: "password", autoComplete: isRegister ? "new-password" : "current-password", placeholder: isRegister ? "Buat password" : "Masukkan password", hint: isRegister ? "Gunakan 8–128 karakter." : undefined })}
        {isRegister && field("confirmPassword", "Konfirmasi password", { type: "password", autoComplete: "new-password", placeholder: "Ulangi password" })}
        {message && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{message}</div>}
        <Button type="submit" disabled={pending} className="h-12 w-full bg-red-600 text-base font-semibold text-white hover:bg-red-700">{pending && <LoaderCircle className="animate-spin" aria-hidden="true" />}{pending ? "Memproses…" : isRegister ? "Buat akun" : "Masuk"}</Button>
      </fieldset>
    </form>
    <p className="mt-6 text-center text-sm text-slate-600">{isRegister ? "Sudah punya akun?" : "Belum punya akun?"} <Link className="font-semibold text-red-700 underline-offset-4 hover:underline" href={isRegister ? ROUTES.login : ROUTES.register}>{isRegister ? "Masuk di sini" : "Daftar sekarang"}</Link></p>
  </>;
}
