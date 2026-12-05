"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ErrorState } from "@/components/shared/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/constant/routes";
import { useGetDetailFile, useUpdateFile } from "@/hooks/api/use-files";
import { getErrorMessage, getErrorStatus } from "@/lib/errors";
import { FilesForm } from "./files-form";

export function EditFilesForm({ id }: { id: number }) {
  const router = useRouter();
  const { data, error, isPending, refetch } = useGetDetailFile(id);
  const updateFiles = useUpdateFile();

  if (isPending) {
    return <Skeleton className="h-96 w-full max-w-2xl" aria-busy="true" />;
  }

  if (!data) {
    const notFound = getErrorStatus(error) === 404;
    return (
      <ErrorState
        title={notFound ? "File tidak ditemukan" : undefined}
        message={getErrorMessage(error)}
        onRetry={notFound ? undefined : () => refetch()}
      />
    );
  }

  return (
    <FilesForm
      key={data.updatedAt}
      submitLabel="Simpan perubahan"
      cancelHref={ROUTES.filesDetail(id)}
      currentFileName={data.fileName}
      onSubmit={async (file) => {
        await updateFiles.mutateAsync({ id, file });
        toast.success("Perubahan disimpan");
        router.replace(ROUTES.filesDetail(id));
      }}
    />
  );
}
