"use client";

import { useRouter } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { FileListQuery } from "@/types/files";
import { buildFileListHref } from "../_lib/search-params";

export function FilesFilters({ query }: { query: FileListQuery }) {
  const router = useRouter();

  function handleLimitChange(value: string) {
    router.replace(
      buildFileListHref({
        page: 1,
        limit: Number(value),
      }),
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted-foreground">Jumlah data</span>

      <Select value={String(query.limit)} onValueChange={handleLimitChange}>
        <SelectTrigger className="w-[120px]">
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="10">10 data</SelectItem>
          <SelectItem value="25">25 data</SelectItem>
          <SelectItem value="50">50 data</SelectItem>
          <SelectItem value="100">100 data</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
