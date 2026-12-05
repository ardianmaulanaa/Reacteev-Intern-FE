import type { Metadata } from "next";
import { AuthForm } from "../_components/auth-form";
export const metadata: Metadata = { title: "Masuk" };
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ registered?: string }> }) {
  const { registered } = await searchParams;
  return <AuthForm mode="login" registered={registered === "1"} />;
}
