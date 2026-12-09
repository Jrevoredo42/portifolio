import { ProjetosClient } from "@/components/pages/ProjetosClient";
import { getProjects } from "@/lib/portfolio-data";

export default async function ProjetosPage() {
  const projects = await getProjects();
  return <ProjetosClient initialProjects={projects} />;
}
