import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdminSession } from "@/lib/auth-guard";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  getNextDisplayOrder,
  parseListField,
  processAndUploadFile,
} from "@/lib/admin-helpers";

const projectSchema = z.object({
  title: z.string().trim().min(2, "O título deve ter pelo menos 2 caracteres."),
  description: z.string().trim().min(5, "A descrição curta é obrigatória."),
  longDescription: z.string().trim().min(10, "A descrição completa é obrigatória."),
  category: z.enum(["web", "mobile", "languages", "fullstack", "design"]),
  year: z.coerce.number().int().min(2000).max(2100),
  demoUrl: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), "URL de demo inválida."),
  githubUrl: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), "URL do GitHub inválida."),
  challenges: z.string().trim().optional(),
  results: z.string().trim().optional(),
});

export async function POST(request: Request) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const formData = await request.formData();

    const parsed = projectSchema.safeParse({
      title: formData.get("title"),
      description: formData.get("description"),
      longDescription: formData.get("longDescription"),
      category: formData.get("category"),
      year: formData.get("year"),
      demoUrl: formData.get("demoUrl") || undefined,
      githubUrl: formData.get("githubUrl") || undefined,
      challenges: formData.get("challenges") || undefined,
      results: formData.get("results") || undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dados do projeto inválidos." },
        { status: 400 }
      );
    }

    const imageFile = formData.get("image");
    if (!(imageFile instanceof File) || imageFile.size === 0) {
      return NextResponse.json(
        { error: "A imagem de capa do projeto é obrigatória." },
        { status: 400 }
      );
    }

    const modalImageEntry = formData.get("modalImage");
    const modalImageFile =
      modalImageEntry instanceof File && modalImageEntry.size > 0
        ? modalImageEntry
        : null;

    const technologies = parseListField(formData.get("technologies"), "comma");
    const features = parseListField(formData.get("features"), "newline");

    const [imageUrl, modalImageUrl, displayOrder] = await Promise.all([
      processAndUploadFile(imageFile, "projects", `${parsed.data.title}-card`, "project"),
      modalImageFile
        ? processAndUploadFile(modalImageFile, "projects", `${parsed.data.title}-modal`, "project")
        : Promise.resolve(null),
      getNextDisplayOrder("projects"),
    ]);

    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("projects")
      .insert({
        title: parsed.data.title,
        description: parsed.data.description,
        long_description: parsed.data.longDescription,
        image_url: imageUrl,
        modal_image_url: modalImageUrl,
        technologies,
        category: parsed.data.category,
        demo_url: parsed.data.demoUrl || null,
        github_url: parsed.data.githubUrl || null,
        features,
        challenges: parsed.data.challenges || null,
        results: parsed.data.results || null,
        year: parsed.data.year,
        display_order: displayOrder,
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    revalidateTag("projects", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/projetos");

    return NextResponse.json(
      {
        id: String(data.id),
        title: data.title,
        description: data.description,
        longDescription: data.long_description,
        image: data.image_url,
        modalImage: data.modal_image_url ?? undefined,
        technologies: data.technologies ?? [],
        category: data.category,
        demoUrl: data.demo_url ?? undefined,
        githubUrl: data.github_url ?? undefined,
        features: data.features ?? [],
        challenges: data.challenges ?? undefined,
        results: data.results ?? undefined,
        year: data.year,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao salvar projeto.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
