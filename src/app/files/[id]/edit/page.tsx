import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { fileIdSchema } from "@/lib/validations/files";
import { EditFilesForm } from "../../_components/edit-files-form";

export const metadata: Metadata = { title: "Ubah file" };

export default async function EditFilesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = fileIdSchema.safeParse(id);
  if (!result.success) notFound();

  return (
    <>
      <PageHeader title="Ubah file" description="Perbarui data file." />
      <EditFilesForm id={result.data} />
    </>
  );
}
