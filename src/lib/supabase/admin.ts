import "server-only";
import { createClient } from "@supabase/supabase-js";

export const PORTFOLIO_STORAGE_BUCKET = "portfolio-media";

export function getSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Variáveis NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY são obrigatórias no servidor."
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function uploadToPortfolioStorage(
  storagePath: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  const supabase = getSupabaseAdminClient();

  const { error } = await supabase.storage
    .from(PORTFOLIO_STORAGE_BUCKET)
    .upload(storagePath, buffer, {
      contentType,
      cacheControl: "31536000",
      upsert: true,
    });

  if (error) {
    throw new Error(`Falha ao enviar arquivo para o Storage: ${error.message}`);
  }

  const { data } = supabase.storage
    .from(PORTFOLIO_STORAGE_BUCKET)
    .getPublicUrl(storagePath);

  return data.publicUrl;
}
