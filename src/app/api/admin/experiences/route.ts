import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdminSession } from "@/lib/auth-guard";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getNextDisplayOrder } from "@/lib/admin-helpers";

const experienceSchema = z.object({
  company: z.string().trim().min(2, "O nome da empresa/instituição é obrigatório."),
  position: z.string().trim().min(2, "O cargo/função é obrigatório."),
  period: z.string().trim().min(2, "O período é obrigatório."),
  description: z.string().trim().min(5, "A descrição é obrigatória."),
  technologies: z.array(z.string().trim().min(1)).default([]),
  achievements: z.array(z.string().trim().min(1)).default([]),
});

export async function POST(request: Request) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = experienceSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dados da experiência inválidos." },
        { status: 400 }
      );
    }

    const displayOrder = await getNextDisplayOrder("experiences");
    const supabase = getSupabaseAdminClient();

    const { data, error } = await supabase
      .from("experiences")
      .insert({
        company: parsed.data.company,
        position: parsed.data.position,
        period: parsed.data.period,
        description: parsed.data.description,
        technologies: parsed.data.technologies,
        achievements: parsed.data.achievements,
        display_order: displayOrder,
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    revalidateTag("experiences", { expire: 0 });
    revalidatePath("/");

    return NextResponse.json(
      {
        id: String(data.id),
        company: data.company,
        position: data.position,
        period: data.period,
        description: data.description,
        technologies: data.technologies ?? [],
        achievements:
          data.achievements && data.achievements.length > 0
            ? data.achievements
            : undefined,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao salvar experiência.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
