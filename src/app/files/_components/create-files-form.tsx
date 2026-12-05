"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ROUTES } from "@/constant/routes";
import { useUploadFile } from "@/hooks/api/use-files";
import { FilesForm } from "./files-form";

export function CreateFilesForm() {
  const router = useRouter();
  const createFiles = useUploadFile();

  return (
    <FilesForm
      submitLabel="Upload file"
      onSubmit={async (values) => {
        const files = await createFiles.mutateAsync(values);
        toast.success("File berhasil diupload");
        router.replace(ROUTES.filesDetail(files.id));
      }}
    />
  );
}
