'use client'

import { Github, ExternalLink, Calendar, Tag } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Project } from "@/types";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

const projectModalImages: Record<string, string> = {
  "1": "/valeu-boi-capa.png",
  "2": "/projects/pe-na-arte-artista.png",
  "3": "/project-atmosfera-modal.png",
  "4": "/projects/alves-advocacia-interno.png",
};

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="ed-modal-content max-w-4xl p-0 overflow-hidden">
        <div className="ed-modal-scroll">
          <div style={{ padding: "clamp(1.5rem, 3.5vw, 2.5rem)" }}>
            <DialogHeader style={{ marginBottom: "1.5rem", paddingRight: "2rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem", marginBottom: "0.6rem" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    padding: "0.28rem 0.7rem",
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: "var(--surface-mint)",
                    color: "var(--brand-green)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  <Tag size={13} />
                  {project.category}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    color: "var(--ink-muted)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  <Calendar size={13} />
                  {project.year}
                </span>
              </div>

              <DialogTitle
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.025em",
                  fontWeight: 700,
                  color: "var(--ink-forest)",
                  textAlign: "left",
                }}
              >
                {project.title}
              </DialogTitle>
            </DialogHeader>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
              <div
                style={{
                  borderRadius: "18px",
                  overflow: "hidden",
                  border: "1px solid var(--line-subtle)",
                  backgroundColor: "var(--surface-cream)",
                }}
              >
                <ImageWithFallback
                  src={projectModalImages[project.id] || project.image}
                  alt={project.title}
                  style={{ width: "100%", height: "auto", objectFit: "cover" }}
                />
              </div>

              {(project.demoUrl || project.githubUrl) && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ed-btn ed-btn--forest"
                    >
                      <ExternalLink size={17} />
                      <span>Ver Projeto</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ed-btn ed-btn--outline"
                    >
                      <Github size={17} />
                      <span>Código Fonte</span>
                    </a>
                  )}
                </div>
              )}

              <div>
                <h3 className="ed-eyebrow" style={{ marginBottom: "0.55rem" }}>
                  Sobre o Projeto
                </h3>
                <p style={{ color: "var(--ink-body)", lineHeight: 1.7 }}>
                  {project.longDescription}
                </p>
              </div>

              <div>
                <h3 className="ed-eyebrow" style={{ marginBottom: "0.75rem" }}>
                  Tecnologias Utilizadas
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className="ed-mint-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.features && project.features.length > 0 && (
                <div>
                  <h3 className="ed-eyebrow" style={{ marginBottom: "0.75rem" }}>
                    Funcionalidades Principais
                  </h3>
                  <ul
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                      gap: "0.65rem 1.25rem",
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                    }}
                  >
                    {project.features.map((feature, index) => (
                      <li
                        key={index}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.55rem",
                          color: "var(--ink-body)",
                          fontSize: "0.9375rem",
                        }}
                      >
                        <span style={{ color: "var(--brand-green)", fontWeight: 700 }}>
                          ▹
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.challenges && (
                <div
                  style={{
                    paddingTop: "1rem",
                    borderTop: "1px solid var(--line-subtle)",
                  }}
                >
                  <h3 className="ed-eyebrow" style={{ marginBottom: "0.55rem" }}>
                    Desafios &amp; Soluções
                  </h3>
                  <p style={{ color: "var(--ink-body)", lineHeight: 1.7 }}>
                    {project.challenges}
                  </p>
                </div>
              )}

              {project.results && (
                <div
                  style={{
                    paddingTop: "1rem",
                    borderTop: "1px solid var(--line-subtle)",
                  }}
                >
                  <h3 className="ed-eyebrow" style={{ marginBottom: "0.55rem" }}>
                    Resultados
                  </h3>
                  <p style={{ color: "var(--ink-body)", lineHeight: 1.7 }}>
                    {project.results}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
