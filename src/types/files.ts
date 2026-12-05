import type { z } from "zod";

import type {
  fileIdSchema,
  fileListQuerySchema,
  fileListResponseSchema,
  filePaginationSchema,
  fileResponseSchema,
  fileSchema,
} from "@/lib/validations/files";

// ID file
export type FileId = z.output<typeof fileIdSchema>;

// Metadata file
export type FileRecord = z.output<typeof fileSchema>;

// Parameter daftar file
export type FileListQuery = z.output<typeof fileListQuerySchema>;

// Input parameter daftar file
export type FileListQueryInput = z.input<typeof fileListQuerySchema>;

// Pagination response
export type FilePagination = z.output<typeof filePaginationSchema>;

// Response satu file
export type FileResponse = z.output<typeof fileResponseSchema>;

// Response daftar file
export type FileListResponse = z.output<typeof fileListResponseSchema>;

// File yang dipilih pengguna
export type FileUploadValues = File;

// Response upload file
export type FileUploadResponse = FileResponse;
