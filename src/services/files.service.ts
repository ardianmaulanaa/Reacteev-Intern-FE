import { ENDPOINTS } from "@/constant/endpoint";
import { FILE_UPLOAD_FIELD } from "@/constant/files";
import { api } from "@/lib/axios";
import { parseResponse } from "@/lib/validations/api";

import {
  fileIdSchema,
  fileListQuerySchema,
  fileListResponseSchema,
  fileResponseSchema,
} from "@/lib/validations/files";

import type {
  FileId,
  FileListQuery,
  FileListResponse,
  FileResponse,
  FileUploadValues,
} from "@/types/files";

type TOptions = {
  signal?: AbortSignal;
};

// GET ALL - Mengambil daftar file
export async function getListFiles(
  rawQuery: Partial<FileListQuery> = {},
  { signal }: TOptions = {},
): Promise<FileListResponse> {
  const { page, limit } = fileListQuerySchema.parse(rawQuery);

  const res = await api.get(ENDPOINTS.FILES.LIST, {
    params: {
      page,
      limit,
    },
    signal,
  });

  return parseResponse(fileListResponseSchema, res.data);
}

// GET ONE - Mengambil detail file berdasarkan ID
export async function getDetailFile(
  id: FileId | string,
  { signal }: TOptions = {},
): Promise<FileResponse> {
  const validId = fileIdSchema.parse(id);

  const res = await api.get(ENDPOINTS.FILES.DETAIL(validId), {
    signal,
  });

  return parseResponse(fileResponseSchema, res.data);
}

// CREATE - Mengupload file ke backend dan Amazon S3
export async function uploadFile(
  file: FileUploadValues,
): Promise<FileResponse> {
  const formData = new FormData();

  formData.append(FILE_UPLOAD_FIELD, file);

  const res = await api.post(ENDPOINTS.FILES.CREATE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return parseResponse(fileResponseSchema, res.data);
}

// UPDATE - Mengganti file berdasarkan ID
export async function updateFile(
  id: FileId | string,
  file: FileUploadValues,
): Promise<FileResponse> {
  const validId = fileIdSchema.parse(id);

  const formData = new FormData();

  formData.append(FILE_UPLOAD_FIELD, file);

  const res = await api.put(ENDPOINTS.FILES.UPDATE(validId), formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return parseResponse(fileResponseSchema, res.data);
}

// DELETE - Soft delete file berdasarkan ID
export async function deleteFile(id: FileId | string): Promise<FileResponse> {
  const validId = fileIdSchema.parse(id);

  const res = await api.delete(ENDPOINTS.FILES.DELETE(validId));

  return parseResponse(fileResponseSchema, res.data);
}
