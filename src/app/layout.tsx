import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.svg";
import { Toaster } from "@/components/ui/sonner";
import { ROUTES } from "@/constant/routes";
import { cn } from "@/lib/utils";
import { QueryProvider } from "@/providers/query-provider";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: { default: "PPDB Telkom", template: "%s · PPDB Telkom" },
  description: "Portal pendaftaran peserta didik baru",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={cn("font-sans", geist.variable)}>
      <body>
        <QueryProvider>
          <header className="border-b">
            <div className="mx-auto flex h-14 max-w-6xl items-center px-4">
              <Link href={ROUTES.home} className="flex items-center gap-2 font-semibold">
                <Image src={logo} alt="" width={24} height={24} priority />
                PPDB Telkom
              </Link>
              <nav aria-label="Navigasi utama" className="ml-auto flex items-center gap-5 text-sm font-medium">
                <Link href={ROUTES.login}>Masuk</Link>
                <Link href={ROUTES.register} className="rounded-lg bg-red-600 px-4 py-2 text-white">Daftar</Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
          <Toaster richColors />
        </QueryProvider>
      </body>
    </html>
  );
}
