import { GraduationCap, BookOpen, ShieldCheck } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid overflow-hidden rounded-3xl border bg-white shadow-sm lg:grid-cols-[0.85fr_1.15fr]">
      <aside className="relative flex flex-col justify-between overflow-hidden bg-slate-950 p-8 text-white sm:p-10 lg:p-12">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[50px] border-white/5" aria-hidden="true" />
        <div className="relative">
          <div className="mb-6 flex lg:mb-12 items-center gap-3"><span className="rounded-xl bg-red-600 p-3"><GraduationCap size={26} /></span><span className="font-semibold tracking-wide">PPDB TELKOM</span></div>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-red-300">Langkah pertama, masa depanmu</p>
          <h1 className="max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">Mulai perjalanan<br />hebatmu di sini.</h1>
          <p className="mt-6 hidden max-w-sm lg:block text-base leading-7 text-slate-300">Satu akun untuk memulai pendaftaran dan menyiapkan langkah menuju sekolah impianmu.</p>
        </div>
        <div className="relative mt-12 hidden space-y-5 lg:block border-t border-white/15 pt-8">
          <div className="flex items-center gap-3 text-sm text-slate-200"><BookOpen className="text-red-300" size={20} />Pilihan jurusan RPL, TKJ, dan DKV</div>
          <div className="flex items-center gap-3 text-sm text-slate-200"><ShieldCheck className="text-red-300" size={20} />Gunakan data diri yang benar dan lengkap</div>
        </div>
      </aside>
      <section className="p-6 sm:p-10 lg:p-12">{children}</section>
    </div>
  );
}
