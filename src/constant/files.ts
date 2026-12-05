export const FILE_UPLOAD_FIELD = "file" as const;

export const FILE_ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const FILE_MAX_SIZE_BYTES = 5 * 1024 * 1024;
export const FILE_MAX_SIZE_MB = 5;
