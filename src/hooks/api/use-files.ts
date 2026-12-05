"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { fileKeys } from "@/constant/query-keys";

import {
  getListFiles,
  getDetailFile,
  uploadFile,
  updateFile,
  deleteFile,
} from "@/services/files.service";

import type {
  FileId,
  FileRecord,
  FileListQuery,
  FileListResponse,
  FileUploadValues,
} from "@/types/files";

// GET ALL
export function useGetListFiles(query: FileListQuery) {
  return useQuery<FileListResponse, Error>({
    queryKey: fileKeys.list(query),
    queryFn: ({ signal }) => getListFiles(query, { signal }),
    placeholderData: keepPreviousData,
  });
}

// GET ONE
export function useGetDetailFile(id: FileId) {
  return useQuery<FileRecord, Error>({
    queryKey: fileKeys.detail(String(id)),
    queryFn: async ({ signal }) => (await getDetailFile(id, { signal })).data,
    enabled: Number.isInteger(id) && id > 0,
  });
}

// CREATE / UPLOAD
export function useUploadFile() {
  const queryClient = useQueryClient();

  return useMutation<FileRecord, Error, FileUploadValues>({
    mutationKey: ["files"],

    mutationFn: async (file) => (await uploadFile(file)).data,

    onSuccess: (file) => {
      queryClient.setQueryData(fileKeys.detail(String(file.id)), file);

      return queryClient.invalidateQueries({
        queryKey: fileKeys.lists(),
      });
    },
  });
}

// UPDATE
type TUpdateFileVariables = {
  id: FileId;
  file: FileUploadValues;
};

export function useUpdateFile() {
  const queryClient = useQueryClient();

  return useMutation<FileRecord, Error, TUpdateFileVariables>({
    mutationKey: ["files"],

    mutationFn: async ({ id, file }) => (await updateFile(id, file)).data,

    onSuccess: (file) => {
      queryClient.setQueryData(fileKeys.detail(String(file.id)), file);

      return queryClient.invalidateQueries({
        queryKey: fileKeys.lists(),
      });
    },
  });
}

// SOFT DELETE
export function useDeleteFile() {
  const queryClient = useQueryClient();

  return useMutation<FileRecord, Error, FileId>({
    mutationKey: ["files"],

    mutationFn: async (id) => (await deleteFile(id)).data,

    onSuccess: (_data, id) => {
      queryClient.removeQueries({
        queryKey: fileKeys.detail(String(id)),
      });
    },

    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: fileKeys.lists(),
      }),
  });
}
