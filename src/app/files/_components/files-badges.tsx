import { Badge } from "@/components/ui/badge";

export function FileTypeBadge({ mimeType }: { mimeType: string }) {
  const labels: Record<string, string> = {
    "image/jpeg": "JPG",
    "image/png": "PNG",
    "image/webp": "WEBP",
  };

  return <Badge variant="secondary">{labels[mimeType] ?? mimeType}</Badge>;
}

export function FileStatusBadge({ deletedAt }: { deletedAt: string | null }) {
  return (
    <Badge variant={deletedAt ? "destructive" : "default"}>
      {deletedAt ? "Dihapus" : "Aktif"}
    </Badge>
  );
}
