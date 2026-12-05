import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { CreateFilesForm } from "../_components/create-files-form";

export const metadata: Metadata = { title: "Upload file" };

export default function CreateFilesPage() {
  return (
    <>
      <PageHeader title="Upload file" description="Pilih file yang ingin diupload." />
      <CreateFilesForm />
    </>
  );
}
