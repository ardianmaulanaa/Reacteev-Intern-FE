"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { DataTable } from "@/components/shared/data-table";

import { Button } from "@/components/ui/button";
import { useGetListFiles } from "@/hooks/api/use-files";

import type { FileRecord, FileListQuery } from "@/types/files";

import { buildFileListHref } from "../_lib/search-params";

import { FilesFilters } from "./files-filters";
import { getFileColumns } from "./files-columns";
import { DeleteFileDialog } from "./delete-files-dialog";

export function FilesList({ query }: { query: FileListQuery }) {
  const router = useRouter();

  const { data, isLoading, isError, error } = useGetListFiles(query);

  const [selectedFile, setSelectedFile] = useState<Pick<
    FileRecord,
    "id" | "fileName"
  > | null>(null);

  const columns = useMemo(() => getFileColumns({ onDelete: setSelectedFile }), []);

  const pagination = data?.pagination;

  function changePage(page: number) {
    router.push(
      buildFileListHref({
        ...query,
        page,
      }),
    );
  }

  if (isLoading) {
    return <p>Memuat data file...</p>;
  }

  if (isError) {
    return <p className="text-red-500">{error.message}</p>;
  }

  return (
    <div className="space-y-4">
      <FilesFilters query={query} />

      <DataTable columns={columns} data={data?.data ?? []} getRowId={(file) => String(file.id)} className="overflow-x-auto rounded-md border" />

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Total: {pagination?.totalData ?? 0} file
        </p>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            disabled={query.page <= 1}
            onClick={() => changePage(query.page - 1)}
          >
            Sebelumnya
          </Button>

          <span>
            {query.page} / {Math.max(1, pagination?.totalPages ?? 1)}
          </span>

          <Button
            variant="outline"
            disabled={query.page >= (pagination?.totalPages ?? 0)}
            onClick={() => changePage(query.page + 1)}
          >
            Selanjutnya
          </Button>
        </div>
      </div>

      <DeleteFileDialog
        file={selectedFile}
        open={selectedFile !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedFile(null);
        }}
      />
    </div>
  );
}
