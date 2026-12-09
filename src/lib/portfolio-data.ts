import "server-only";
import { unstable_cache } from "next/cache";
import { getSupabasePublicClient } from "@/lib/supabase/public";
import type { Certificate, Project, TechStack, WorkExperience } from "@/types";

export const getProjects = unstable_cache(
  async (): Promise<Project[]> => {
    const supabase = getSupabasePublicClient();
    const { data, error } = await supabase
      .from("projects")
      .select(
        "id, title, description, long_description, image_url, modal_image_url, technologies, category, demo_url, github_url, features, challenges, results, year"
      )
      .order("display_order", { ascending: true })
      .order("id", { ascending: true });

    if (error) {
      throw new Error(`Erro ao carregar projetos: ${error.message}`);
    }

    return (data ?? []).map((row) => ({
      id: String(row.id),
      title: row.title,
      description: row.description,
      longDescription: row.long_description,
      image: row.image_url,
      modalImage: row.modal_image_url ?? undefined,
      technologies: row.technologies ?? [],
      category: row.category as Project["category"],
      demoUrl: row.demo_url ?? undefined,
      githubUrl: row.github_url ?? undefined,
      features: row.features ?? [],
      challenges: row.challenges ?? undefined,
      results: row.results ?? undefined,
      year: row.year,
    }));
  },
  ["portfolio-projects"],
  { tags: ["projects"], revalidate: 3600 }
);

export const getTechnologies = unstable_cache(
  async (): Promise<TechStack[]> => {
    const supabase = getSupabasePublicClient();
    const { data, error } = await supabase
      .from("technologies")
      .select("id, name, icon_url, category, level")
      .order("display_order", { ascending: true })
      .order("id", { ascending: true });

    if (error) {
      throw new Error(`Erro ao carregar tecnologias: ${error.message}`);
    }

    return (data ?? []).map((row) => ({
      id: String(row.id),
      name: row.name,
      icon: row.icon_url,
      category: row.category as TechStack["category"],
      level: row.level ?? undefined,
    }));
  },
  ["portfolio-technologies"],
  { tags: ["technologies"], revalidate: 3600 }
);

export const getCertificates = unstable_cache(
  async (): Promise<Certificate[]> => {
    const supabase = getSupabasePublicClient();
    const { data, error } = await supabase
      .from("certificates")
      .select(
        "id, title, organization, date, image_url, cover_image_url, category, url, description"
      )
      .order("display_order", { ascending: true })
      .order("id", { ascending: true });

    if (error) {
      throw new Error(`Erro ao carregar certificados: ${error.message}`);
    }

    return (data ?? []).map((row) => ({
      id: String(row.id),
      title: row.title,
      organization: row.organization,
      date: row.date,
      image: row.image_url,
      coverImage: row.cover_image_url ?? undefined,
      category: row.category as Certificate["category"],
      url: row.url ?? undefined,
      description: row.description ?? undefined,
    }));
  },
  ["portfolio-certificates"],
  { tags: ["certificates"], revalidate: 3600 }
);

export const getExperiences = unstable_cache(
  async (): Promise<WorkExperience[]> => {
    const supabase = getSupabasePublicClient();
    const { data, error } = await supabase
      .from("experiences")
      .select(
        "id, company, position, period, description, technologies, achievements"
      )
      .order("display_order", { ascending: true })
      .order("id", { ascending: true });

    if (error) {
      throw new Error(`Erro ao carregar experiências: ${error.message}`);
    }

    return (data ?? []).map((row) => ({
      id: String(row.id),
      company: row.company,
      position: row.position,
      period: row.period,
      description: row.description,
      technologies: row.technologies ?? [],
      achievements:
        row.achievements && row.achievements.length > 0
          ? row.achievements
          : undefined,
    }));
  },
  ["portfolio-experiences"],
  { tags: ["experiences"], revalidate: 3600 }
);

export const getSiteAssets = unstable_cache(
  async (): Promise<Record<string, string>> => {
    const supabase = getSupabasePublicClient();
    const { data, error } = await supabase
      .from("site_assets")
      .select("key, url");

    if (error) {
      throw new Error(`Erro ao carregar assets do site: ${error.message}`);
    }

    const map: Record<string, string> = {};
    for (const row of data ?? []) {
      map[row.key] = row.url;
    }
    return map;
  },
  ["portfolio-site-assets"],
  { tags: ["site-assets"], revalidate: 3600 }
);
