import { DEFAULT_LIMIT, DEFAULT_PAGE } from "@/constant/pagination";

import { ROUTES } from "@/constant/routes";

import { fileListQuerySchema } from "@/lib/validations/files";

import type { FileListQuery } from "@/types/files";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function parseFileListQuery(
  searchParams: RawSearchParams,
): FileListQuery {
  const result = fileListQuerySchema.safeParse({
    page: searchParams.page,
    limit: searchParams.limit,
  });

  if (!result.success) {
    return {
      page: DEFAULT_PAGE,
      limit: DEFAULT_LIMIT,
    };
  }

  return result.data;
}

export function buildFileListHref(query: Partial<FileListQuery>): string {
  const params = new URLSearchParams();

  if (query.page !== undefined) {
    params.set("page", String(query.page));
  }

  if (query.limit !== undefined) {
    params.set("limit", String(query.limit));
  }

  const qs = params.toString();

  return qs ? `${ROUTES.files}?${qs}` : ROUTES.files;
}
