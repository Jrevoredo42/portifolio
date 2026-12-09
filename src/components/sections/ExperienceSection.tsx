'use client'

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import { useInViewReveal } from "@/hooks/useAnimation";
import { WorkExperience } from "@/types";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { AddExperienceModal } from "@/components/admin/AddExperienceModal";

interface ExperienceSectionProps {
  initialExperiences: WorkExperience[];
  spotlightUrl: string;
}

export function ExperienceSection({
  initialExperiences,
  spotlightUrl,
}: ExperienceSectionProps) {
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "admin";

  const spotlightRef = useInViewReveal<HTMLDivElement>();
  const ledgerRef = useInViewReveal<HTMLDivElement>();
  const [experiences, setExperiences] = useState<WorkExperience[]>(initialExperiences);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    setExperiences(initialExperiences);
  }, [initialExperiences]);

  return (
    <>
      {/* Deep Forest Editorial Spotlight Banner */}
      <section className="ed-band ed-band--forest">
        <div className="ed-container">
          <div ref={spotlightRef} className="ed-spotlight-banner ed-reveal">
            <ImageWithFallback
              src={spotlightUrl}
              alt="João Revoredo trabalhando em cafeteria"
              className="ed-spotlight-img"
            />
            <div className="ed-spotlight-scrim" />
            <div className="ed-spotlight-content">
              <div>
                <span className="ed-eyebrow ed-eyebrow--light">
                  Pesquisador, Produtor Cultural &amp; Engenheiro
                </span>
                <h2 className="ed-spotlight-title">
                  Tecnologia, Arte &amp; Impacto
                </h2>
              </div>
              <Link href="/sobre" className="ed-btn ed-btn--pistachio">
                <span>Sobre João Revoredo</span>
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Editorial Trajectory Ledger */}
      <section className="ed-band ed-band--ivory">
        <div className="ed-container">
          <div ref={ledgerRef} className="ed-exp-layout ed-reveal">
            <div className="ed-exp-sticky">
              <span className="ed-eyebrow">Trajetória</span>
              <h2 className="ed-display-h2" style={{ marginTop: "0.45rem" }}>
                Experiência
              </h2>
              <p className="ed-lead" style={{ marginTop: "0.75rem" }}>
                Minha trajetória profissional e conquistas
              </p>
              <span className="ed-exp-span">2017 — Atual · {experiences.length} marcos</span>

              {isAdmin && (
                <div style={{ marginTop: "1.25rem" }}>
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(true)}
                    className="ed-btn ed-btn--sm ed-btn--forest"
                  >
                    <Plus size={16} />
                    <span>Adicionar Experiência</span>
                  </button>
                </div>
              )}
            </div>

            <div className="ed-exp-list">
              {experiences.map((exp, index) => (
                <article key={exp.id} className="ed-exp-item">
                  <div className="ed-exp-top">
                    <span className="ed-exp-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="ed-exp-period">{exp.period}</span>
                  </div>

                  <div>
                    <h3 className="ed-exp-role">{exp.position}</h3>
                    <p className="ed-exp-company" style={{ marginTop: "0.25rem" }}>
                      {exp.company}
                    </p>
                  </div>

                  <p className="ed-exp-desc">{exp.description}</p>

                  {exp.achievements && exp.achievements.length > 0 && (
                    <div className="ed-exp-achievements">
                      <span className="ed-exp-achievements-label">Conquistas:</span>
                      <ul style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="ed-exp-achievement">
                            <CheckCircle2
                              size={16}
                              style={{
                                color: "var(--brand-green)",
                                marginTop: "0.2rem",
                                flexShrink: 0,
                              }}
                            />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="ed-exp-tags">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="ed-mint-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isAdmin && (
        <AddExperienceModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onCreated={(newExp) => setExperiences((prev) => [...prev, newExp])}
        />
      )}
    </>
  );
}
