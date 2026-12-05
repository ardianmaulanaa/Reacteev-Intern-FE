import { describe, expect, it } from "vitest";
import { FILE_MAX_SIZE_BYTES } from "@/constant/files";
import { fileIdSchema, fileUploadSchema } from "./files";

describe("file upload validation", () => {
  it.each(["image/jpeg", "image/png", "image/webp"])("accepts %s", (type) => {
    expect(fileUploadSchema.safeParse(new File(["image"], "image", { type })).success).toBe(true);
  });

  it("rejects missing, empty, unsupported, and oversized files", () => {
    const invalid = [
      null,
      new File([], "empty.png", { type: "image/png" }),
      new File(["text"], "text.txt", { type: "text/plain" }),
      new File([new Uint8Array(FILE_MAX_SIZE_BYTES + 1)], "large.png", { type: "image/png" }),
    ];
    for (const file of invalid) expect(fileUploadSchema.safeParse(file).success).toBe(false);
  });

  it("accepts the maximum allowed size", () => {
    const file = new File([new Uint8Array(FILE_MAX_SIZE_BYTES)], "image.png", { type: "image/png" });
    expect(fileUploadSchema.safeParse(file).success).toBe(true);
  });
});

describe("file route IDs", () => {
  it("converts route parameters to numeric IDs", () => {
    expect(fileIdSchema.parse("12")).toBe(12);
  });
  it.each(["upload", "0", "-1", "1.5", ""])("rejects invalid ID %s", (id) => {
    expect(fileIdSchema.safeParse(id).success).toBe(false);
  });
});
