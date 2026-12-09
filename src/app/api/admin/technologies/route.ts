import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdminSession } from "@/lib/auth-guard";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getNextDisplayOrder, processAndUploadFile } from "@/lib/admin-helpers";

const technologySchema = z.object({
  name: z.string().trim().min(1, "O nome da tecnologia é obrigatório."),
  category: z.enum([
    "frontend",
    "backend",
    "languages",
    "database",
    "devops",
    "design",
  ]),
  level: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : v),
    z.coerce.number().int().min(0).max(100).optional()
  ),
});

export async function POST(request: Request) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const formData = await request.formData();

    const parsed = technologySchema.safeParse({
      name: formData.get("name"),
      category: formData.get("category"),
      level: formData.get("level"),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dados da tecnologia inválidos." },
        { status: 400 }
      );
    }

    const iconFile = formData.get("icon");
    if (!(iconFile instanceof File) || iconFile.size === 0) {
      return NextResponse.json(
        { error: "O ícone da tecnologia é obrigatório." },
        { status: 400 }
      );
    }

    const [iconUrl, displayOrder] = await Promise.all([
      processAndUploadFile(iconFile, "technologies", parsed.data.name, "icon"),
      getNextDisplayOrder("technologies"),
    ]);

    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("technologies")
      .insert({
        name: parsed.data.name,
        icon_url: iconUrl,
        category: parsed.data.category,
        level: parsed.data.level ?? null,
        display_order: displayOrder,
      })
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Esta tecnologia já está cadastrada." },
          { status: 409 }
        );
      }
      throw new Error(error.message);
    }

    revalidateTag("technologies", { expire: 0 });
    revalidatePath("/");

    return NextResponse.json(
      {
        id: String(data.id),
        name: data.name,
        icon: data.icon_url,
        category: data.category,
        level: data.level ?? undefined,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao salvar tecnologia.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
