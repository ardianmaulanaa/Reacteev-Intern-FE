"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { FILE_ALLOWED_MIME_TYPES, FILE_MAX_SIZE_MB } from "@/constant/files";
import { ROUTES } from "@/constant/routes";
import { getErrorMessage } from "@/lib/errors";
import { fileUploadSchema } from "@/lib/validations/files";
import type { FileUploadValues } from "@/types/files";

type FilesFormProps = {
  currentFileName?: string;
  submitLabel: string;
  cancelHref?: string;
  onSubmit: (file: FileUploadValues) => Promise<void>;
};

export function FilesForm({ currentFileName, submitLabel, cancelHref = ROUTES.files, onSubmit }: FilesFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitting = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const result = fileUploadSchema.safeParse(file);
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    submitting.current = true;
    setIsSubmitting(true);
    setError(undefined);
    try {
      await onSubmit(result.data);
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="max-w-2xl">
      <FieldGroup>
        {currentFileName && <p className="text-sm">File saat ini: {currentFileName}</p>}
        <Field data-invalid={!!error}>
          <FieldLabel htmlFor="file">{currentFileName ? "File pengganti" : "File"}</FieldLabel>
          <Input id="file" type="file" accept={FILE_ALLOWED_MIME_TYPES.join(",")} disabled={isSubmitting} aria-invalid={!!error} aria-describedby="file-help file-error" onChange={(event) => { setFile(event.target.files?.[0] ?? null); setError(undefined); }} />
          <p id="file-help" className="text-sm text-muted-foreground">JPG, PNG, atau WEBP. Maksimal {FILE_MAX_SIZE_MB} MB.</p>
          <FieldError id="file-error">{error}</FieldError>
        </Field>
        <div className="flex items-center gap-2">
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Menyimpan…" : submitLabel}</Button>
          <Button asChild variant="outline"><Link href={cancelHref}>Batal</Link></Button>
        </div>
      </FieldGroup>
    </form>
  );
}
