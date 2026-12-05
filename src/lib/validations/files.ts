import { z } from "zod";
import { FILE_ALLOWED_MIME_TYPES, FILE_MAX_SIZE_BYTES, FILE_MAX_SIZE_MB } from "@/constant/files";

import { DEFAULT_LIMIT, DEFAULT_PAGE, MAX_LIMIT } from "@/constant/pagination";

// Validasi ID file
export const fileIdSchema = z.coerce.number().int().positive({
  error: "ID file harus berupa angka positif",
});

// Validasi metadata file
export const fileSchema = z.object({
  id: z.number().int().positive(),
  fileName: z.string().min(1),
  objectKey: z.string().min(1),
  mimeType: z.string().min(1),
  fileSize: z.number().int().nonnegative(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  deletedAt: z.iso.datetime().nullable(),
});

// Validasi parameter pagination
export const fileListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(DEFAULT_PAGE),

  limit: z.coerce.number().int().min(1).max(MAX_LIMIT).default(DEFAULT_LIMIT),
});

// Validasi pagination response backend
export const filePaginationSchema = z.object({
  page: z.number().int().min(1),
  limit: z.number().int().min(1),
  totalData: z.number().int().min(0),
  totalPages: z.number().int().min(0),
});

// Validasi response satu file
export const fileResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  data: fileSchema,
});

// Validasi response daftar file
export const fileListResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  data: z.array(fileSchema),
  pagination: filePaginationSchema,
});

// Validasi file sebelum dikirim sebagai multipart/form-data.
export const fileUploadSchema = z.file({ error: "Pilih file terlebih dahulu" })
  .min(1, "File tidak boleh kosong")
  .max(FILE_MAX_SIZE_BYTES, `Ukuran file maksimal ${FILE_MAX_SIZE_MB} MB`)
  .mime([...FILE_ALLOWED_MIME_TYPES], "Format file harus JPG, PNG, atau WEBP");
