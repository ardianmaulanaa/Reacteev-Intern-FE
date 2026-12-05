import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constant/routes";

import { FilesList } from "./_components/files-list";

import { parseFileListQuery, type RawSearchParams } from "./_lib/search-params";

export const metadata: Metadata = {
  title: "File Management PPDB",
};

export default async function FilesPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const query = parseFileListQuery(await searchParams);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">File Management PPDB</h1>

          <p className="text-muted-foreground">Kelola file dan dokumen PPDB.</p>
        </div>

        <Button asChild>
          <Link href={ROUTES.filesNew}>Upload File</Link>
        </Button>
      </div>

      <FilesList query={query} />
    </div>
  );
}
