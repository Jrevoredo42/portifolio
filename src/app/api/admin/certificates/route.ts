import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdminSession } from "@/lib/auth-guard";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getNextDisplayOrder, processAndUploadFile } from "@/lib/admin-helpers";

const certificateSchema = z.object({
  title: z.string().trim().min(2, "O título do certificado é obrigatório."),
  organization: z.string().trim().min(2, "A instituição emissora é obrigatória."),
  date: z.string().trim().min(2, "A data/ano é obrigatória."),
  category: z.enum(["infra", "language", "other", "frontend", "backend", "ai"]),
  description: z.string().trim().optional(),
  url: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), "URL do certificado inválida."),
});

export async function POST(request: Request) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const formData = await request.formData();

    const parsed = certificateSchema.safeParse({
      title: formData.get("title"),
      organization: formData.get("organization"),
      date: formData.get("date"),
      category: formData.get("category"),
      description: formData.get("description") || undefined,
      url: formData.get("url") || undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dados do certificado inválidos." },
        { status: 400 }
      );
    }

    const imageFile = formData.get("image");
    if (!(imageFile instanceof File) || imageFile.size === 0) {
      return NextResponse.json(
        { error: "A imagem do certificado é obrigatória." },
        { status: 400 }
      );
    }

    const coverEntry = formData.get("coverImage");
    const coverFile =
      coverEntry instanceof File && coverEntry.size > 0 ? coverEntry : null;

    const [imageUrl, coverImageUrl, displayOrder] = await Promise.all([
      processAndUploadFile(imageFile, "certificates", parsed.data.title, "certificate"),
      coverFile
        ? processAndUploadFile(
            coverFile,
            "certificates",
            `${parsed.data.title}-cover`,
            "certificate"
          )
        : Promise.resolve(null),
      getNextDisplayOrder("certificates"),
    ]);

    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("certificates")
      .insert({
        title: parsed.data.title,
        organization: parsed.data.organization,
        date: parsed.data.date,
        image_url: imageUrl,
        cover_image_url: coverImageUrl,
        category: parsed.data.category,
        url: parsed.data.url || null,
        description: parsed.data.description || null,
        display_order: displayOrder,
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    revalidateTag("certificates", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/certificados");

    return NextResponse.json(
      {
        id: String(data.id),
        title: data.title,
        organization: data.organization,
        date: data.date,
        image: data.image_url,
        coverImage: data.cover_image_url ?? undefined,
        category: data.category,
        url: data.url ?? undefined,
        description: data.description ?? undefined,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao salvar certificado.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
