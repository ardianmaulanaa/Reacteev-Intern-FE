"use client";

import {
  type DataTableColumnDef,
} from "@/components/shared/data-table";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constant/routes";
import type { FileRecord } from "@/types/files";

import { FileTypeBadge, FileStatusBadge } from "./files-badges";

type FileColumnsOptions = {
  onDelete: (file: Pick<FileRecord, "id" | "fileName">) => void;
};

export function getFileColumns({
  onDelete,
}: FileColumnsOptions): DataTableColumnDef<FileRecord>[] {
  return [
    {
      accessorKey: "id",
      header: "ID",
    },
    {
      accessorKey: "fileName",
      header: "Nama File",
    },
    {
      accessorKey: "mimeType",
      header: "Format",
      cell: ({ row }) => <FileTypeBadge mimeType={row.original.mimeType} />,
    },
    {
      accessorKey: "fileSize",
      header: "Ukuran",
      cell: ({ row }) => `${(row.original.fileSize / 1024).toFixed(2)} KB`,
    },
    {
      accessorKey: "createdAt",
      header: "Tanggal Upload",
      cell: ({ row }) =>
        row.original.createdAt
          ? new Date(row.original.createdAt).toLocaleString("id-ID")
          : "-",
    },
    {
      accessorKey: "deletedAt",
      header: "Status",
      cell: ({ row }) => <FileStatusBadge deletedAt={row.original.deletedAt} />,
    },
    {
      id: "actions",
      header: "Aksi",
      cell: ({ row }) => {
        const file = row.original;

        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={ROUTES.filesDetail(file.id)}>Detail</Link>
            </Button>

            <Button variant="outline" size="sm" asChild>
              <Link href={ROUTES.filesEdit(file.id)}>Edit</Link>
            </Button>

            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete(file)}
            >
              Hapus
            </Button>
          </div>
        );
      },
    },
  ];
}
