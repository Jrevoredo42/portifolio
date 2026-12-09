'use client'

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { ArrowUpRight, Filter, Plus } from "lucide-react";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { AddProjectModal } from "@/components/admin/AddProjectModal";
import { Project } from "@/types";

const categoryNames: Record<string, string> = {
  fullstack: "Full Stack",
  web: "Web",
  mobile: "Mobile",
  languages: "Linguagens",
  design: "Design",
};

export function ProjetosClient({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "admin";

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

  const categories = [
    { label: "Todos", value: "all" },
    { label: "Web", value: "web" },
    { label: "Mobile", value: "mobile" },
    { label: "Full Stack", value: "fullstack" },
    { label: "Design", value: "design" },
  ];

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div style={{ width: "100%" }}>
      <section className="ed-page-header">
        <div className="ed-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div>
              <span className="ed-eyebrow">Acervo ({projects.length})</span>
              <h1 className="ed-display-h1" style={{ marginTop: "0.55rem" }}>
                Projetos
              </h1>
              <p className="ed-lead" style={{ marginTop: "0.85rem", maxWidth: "40rem" }}>
                Alguns dos projetos que desenvolvi ao longo da minha carreira
              </p>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="ed-btn ed-btn--forest"
              >
                <Plus size={18} />
                <span>Adicionar Projeto</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="ed-band ed-band--ivory">
        <div className="ed-container">
          <div className="ed-filter-bar" role="tablist" aria-label="Filtrar projetos">
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontFamily: "var(--font-mono)",
                fontSize: "0.8125rem",
                color: "var(--ink-muted)",
                marginRight: "0.35rem",
              }}
            >
              <Filter size={16} />
              Filtrar:
            </span>
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                role="tab"
                aria-selected={filter === category.value}
                onClick={() => setFilter(category.value)}
                className={`ed-filter-pill ${
                  filter === category.value ? "ed-filter-pill--active" : ""
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="ed-projects-editorial-grid">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                className="ed-project-poster"
                onClick={() => setSelectedProject(project)}
                aria-label={`Ver detalhes de ${project.title}`}
              >
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="ed-gallery-card-img"
                />
                <div className="ed-gallery-card-scrim" />

                <div className="ed-gallery-card-top">
                  <span className="ed-card-tag">
                    {categoryNames[project.category] ?? project.category}
                  </span>
                  <span
                    className="ed-card-tag"
                    style={{
                      backgroundColor: "rgba(199, 232, 169, 0.9)",
                      color: "var(--ink-forest)",
                      borderColor: "transparent",
                    }}
                  >
                    Ver Detalhes <ArrowUpRight size={13} style={{ marginLeft: "0.25rem" }} />
                  </span>
                </div>

                <div className="ed-gallery-card-body">
                  <span className="ed-gallery-card-year">{project.year}</span>
                  <h2 className="ed-gallery-card-title">{project.title}</h2>
                  <p className="ed-gallery-card-desc">{project.description}</p>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.4rem",
                      marginTop: "0.35rem",
                    }}
                  >
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.7rem",
                          color: "rgba(246, 244, 238, 0.85)",
                          padding: "0.18rem 0.55rem",
                          borderRadius: "9999px",
                          backgroundColor: "rgba(246, 244, 238, 0.12)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          color: "var(--brand-pistachio)",
                          padding: "0.18rem 0.4rem",
                        }}
                      >
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "4rem 1.5rem",
                borderRadius: "var(--radius-card)",
                backgroundColor: "var(--surface-cream)",
                border: "1px solid var(--line-subtle)",
              }}
            >
              <p className="ed-lead">Nenhum projeto encontrado nesta categoria.</p>
            </div>
          )}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {isAdmin && (
        <AddProjectModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onCreated={(newProject) => setProjects((prev) => [...prev, newProject])}
        />
      )}
    </div>
  );
}
