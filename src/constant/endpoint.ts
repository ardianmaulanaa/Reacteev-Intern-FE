export const ENDPOINTS = {
  FILES: {
    LIST: "/files",
    CREATE: "/files",
    DETAIL: (id: string | number) => `/files/${encodeURIComponent(id)}`,
    UPDATE: (id: string | number) => `/files/${encodeURIComponent(id)}`,
    DELETE: (id: string | number) => `/files/${encodeURIComponent(id)}`,
  },
} as const;
