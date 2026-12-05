import type { FileListQuery } from "@/types/files";

export const fileKeys = {
  all: ["files"] as const,

  lists: () => [...fileKeys.all, "list"] as const,

  list: (query: FileListQuery) => [...fileKeys.lists(), query] as const,

  details: () => [...fileKeys.all, "detail"] as const,

  detail: (id: string) => [...fileKeys.details(), id] as const,
};
