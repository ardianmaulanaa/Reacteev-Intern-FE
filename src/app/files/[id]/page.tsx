import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fileIdSchema } from "@/lib/validations/files";
import { FilesDetailView } from "../_components/files-detail-view";

export const metadata: Metadata = { title: "Detail file" };

export default async function FilesDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = fileIdSchema.safeParse(id);
  if (!result.success) notFound();

  return <FilesDetailView id={result.data} />;
}
