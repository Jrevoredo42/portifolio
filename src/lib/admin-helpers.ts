import "server-only";
import { getSupabaseAdminClient, uploadToPortfolioStorage } from "@/lib/supabase/admin";
import { optimizeImageBuffer, type ImagePreset } from "@/lib/image-optimizer";

export function slugifyFilename(value: string): string {
  const slug = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug || "asset";
}

export async function getNextDisplayOrder(
  table: "projects" | "technologies" | "certificates" | "experiences"
): Promise<number> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from(table)
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1);

  if (error) {
    throw new Error(`Erro ao consultar ordem em ${table}: ${error.message}`);
  }

  return ((data?.[0]?.display_order as number | undefined) ?? 0) + 1;
}

export async function processAndUploadFile(
  file: File,
  folder: string,
  baseName: string,
  preset: ImagePreset
): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const rawBuffer = Buffer.from(arrayBuffer);
  const optimized = await optimizeImageBuffer(rawBuffer, file.type, preset);
  const storagePath = `${folder}/${Date.now()}-${slugifyFilename(baseName)}.${optimized.extension}`;
  return uploadToPortfolioStorage(storagePath, optimized.buffer, optimized.contentType);
}

export function parseListField(raw: FormDataEntryValue | null, mode: "comma" | "newline"): string[] {
  if (typeof raw !== "string") return [];
  const trimmed = raw.trim();
  if (!trimmed) return [];

  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      // Fallback to delimiter split
    }
  }

  const delimiter = mode === "comma" ? "," : /\r?\n/;
  return trimmed
    .split(delimiter)
    .map((item) => item.trim())
    .filter(Boolean);
}
