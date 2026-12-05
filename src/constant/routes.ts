export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",

  files: "/files",

  filesNew: "/files/upload",

  filesDetail: (id: string | number) => `/files/${encodeURIComponent(id)}`,

  filesEdit: (id: string | number) => `/files/${encodeURIComponent(id)}/edit`,
} as const;
