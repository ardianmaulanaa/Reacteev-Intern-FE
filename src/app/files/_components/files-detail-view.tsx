"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ErrorState } from "@/components/shared/error-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/constant/routes";
import { useGetDetailFile } from "@/hooks/api/use-files";
import { getErrorMessage, getErrorStatus } from "@/lib/errors";
import { formatDateTime } from "@/lib/format";
import { DeleteFileDialog } from "./delete-files-dialog";
import { FileTypeBadge, FileStatusBadge } from "./files-badges";

export function FilesDetailView({ id }: { id: number }) {
  const router = useRouter();
  const { data, error, isPending, refetch } = useGetDetailFile(id);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  if (isPending) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Memuat file">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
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
    <div>
      <PageHeader
        title={data.fileName}
        description={`Diupload ${formatDateTime(data.createdAt)}`}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href={ROUTES.filesEdit(data.id)}>Ubah</Link>
            </Button>
            <Button
              variant="destructive"
              onClick={() => setConfirmingDelete(true)}
            >
              Hapus
            </Button>
          </>
        }
      />

      <div className="mb-4 flex items-center gap-2">
        <FileTypeBadge mimeType={data.mimeType} />
        <FileStatusBadge deletedAt={data.deletedAt} />
      </div>

      <Card>
        <CardContent className="space-y-4">
          <p>Ukuran: {(data.fileSize / 1024).toFixed(2)} KB</p>
          <p className="break-all">Object key: {data.objectKey}</p>
          <p className="text-xs text-muted-foreground">
            Diperbarui {formatDateTime(data.updatedAt)}
          </p>
        </CardContent>
      </Card>

      <DeleteFileDialog
        file={data}
        open={confirmingDelete}
        onOpenChange={setConfirmingDelete}
        onDeleted={() => router.replace(ROUTES.files)}
      />
    </div>
  );
}
