'use client'

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Project } from "@/types";
import { useInViewReveal } from "@/hooks/useAnimation";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { ProjectModal } from "@/components/ui/ProjectModal";

const categoryNames: Record<Project["category"], string> = {
  fullstack: "Full Stack",
  web: "Web",
  mobile: "Mobile",
  languages: "Linguagens",
  design: "Design",
};

export function FeaturedProjectsSection({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const headRef = useInViewReveal<HTMLDivElement>();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(track.clientWidth * 0.72, 300);
    track.scrollBy({
      left: direction === "prev" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <section className="ed-band ed-band--ivory">
      <div className="ed-container">
        <div
          ref={headRef}
          className="ed-section-head ed-section-head--split ed-reveal"
        >
          <div>
            <span className="ed-eyebrow">Curadoria ({initialProjects.length})</span>
            <h2 className="ed-display-h2" style={{ marginTop: "0.45rem" }}>
              Projetos
            </h2>
            <p className="ed-lead" style={{ marginTop: "0.6rem", maxWidth: "36rem" }}>
              Alguns dos projetos que desenvolvi ao longo da minha carreira, clientes reais e soluções reais
            </p>
          </div>
          <Link href="/projetos" className="ed-btn ed-btn--outline">
            <span>Explorar Projetos</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="ed-gallery-wrap">
          <div ref={trackRef} className="ed-gallery-track">
            {initialProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                className="ed-gallery-card"
                onClick={() => setSelectedProject(project)}
                aria-label={`Ver detalhes do projeto ${project.title}`}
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
                </div>
                <div className="ed-gallery-card-body">
                  <span className="ed-gallery-card-year">{project.year}</span>
                  <h3 className="ed-gallery-card-title">{project.title}</h3>
                  <p className="ed-gallery-card-desc">{project.description}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="ed-gallery-controls">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                color: "var(--ink-muted)",
              }}
            >
              Clique em um projeto para ver a ficha completa
            </span>
            <div className="ed-gallery-arrows">
              <button
                type="button"
                className="ed-icon-btn"
                aria-label="Projeto anterior"
                onClick={() => scrollTrack("prev")}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="ed-icon-btn"
                aria-label="Próximo projeto"
                onClick={() => scrollTrack("next")}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
