"use client";

import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { useDeleteFile } from "@/hooks/api/use-files";
import { getErrorMessage } from "@/lib/errors";
import type { FileRecord } from "@/types/files";

type Props = {
  file: Pick<FileRecord, "id" | "fileName"> | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted?: () => void;
};

export function DeleteFileDialog({ file, open, onOpenChange, onDeleted }: Props) {
  const mutation = useDeleteFile();
  async function handleDelete() {
    if (!file || mutation.isPending) return;
    try {
      await mutation.mutateAsync(file.id);
      toast.success("File berhasil dihapus");
      onOpenChange(false);
      onDeleted?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }
  return <ConfirmDialog open={open && file !== null} onOpenChange={onOpenChange} title="Hapus file" description={`Apakah Anda yakin ingin menghapus file ${file?.fileName ?? ""}?`} isPending={mutation.isPending} onConfirm={handleDelete} />;
}
