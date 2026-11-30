'use client'

import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useInViewReveal } from "@/hooks/useAnimation";
import { experiences } from "@/data/mockData";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export function ExperienceSection() {
  const spotlightRef = useInViewReveal<HTMLDivElement>();
  const ledgerRef = useInViewReveal<HTMLDivElement>();

  return (
    <>
      {/* Deep Forest Editorial Spotlight Banner (Frans Hals Image 4 rhythm) */}
      <section className="ed-band ed-band--forest">
        <div className="ed-container">
          <div ref={spotlightRef} className="ed-spotlight-banner ed-reveal">
            <ImageWithFallback
              src="/revoredo-1.jpeg"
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
    </>
  );
}
