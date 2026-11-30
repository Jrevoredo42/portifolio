'use client'

import { useState, useMemo } from "react";
import { useInViewReveal } from "@/hooks/useAnimation";
import { techStack } from "@/data/mockData";
import { TechStack } from "@/types";

const categoryLabels: Record<TechStack["category"], string> = {
  languages: "Linguagens",
  frontend: "Front-end",
  backend: "Back-end",
  database: "Banco de Dados",
  devops: "DevOps",
  design: "Design",
};

export function TechStackSection() {
  const headRef = useInViewReveal<HTMLDivElement>();
  const [activeCategory, setActiveCategory] = useState<"all" | TechStack["category"]>("all");

  const availableCategories = useMemo(() => {
    const counts = new Map<TechStack["category"], number>();
    for (const item of techStack) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, []);

  const filteredTech = useMemo(() => {
    if (activeCategory === "all") return techStack;
    return techStack.filter((tech) => tech.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="ed-band ed-band--linen">
      <div className="ed-container">
        <div ref={headRef} className="ed-section-head ed-reveal">
          <span className="ed-eyebrow">Stack Técnica</span>
          <h2 className="ed-display-h2">Tecnologias</h2>
          <p className="ed-lead" style={{ maxWidth: "36rem" }}>
            Ferramentas e tecnologias que utilizo no dia a dia
          </p>
        </div>

        <div className="ed-filter-bar" role="tablist" aria-label="Filtrar tecnologias por categoria">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`ed-filter-pill ${
              activeCategory === "all" ? "ed-filter-pill--active" : ""
            }`}
          >
            <span>Todas</span>
            <span className="ed-filter-count">{techStack.length}</span>
          </button>

          {availableCategories.map(([category, count]) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`ed-filter-pill ${
                activeCategory === category ? "ed-filter-pill--active" : ""
              }`}
            >
              <span>{categoryLabels[category]}</span>
              <span className="ed-filter-count">{count}</span>
            </button>
          ))}
        </div>

        <div className="ed-tech-grid">
          {filteredTech.map((tech) => (
            <div key={tech.name} className="ed-tech-card">
              <div className="ed-tech-card-top">
                <div className="ed-tech-icon-box">
                  <img src={tech.icon} alt={tech.name} />
                </div>
                <span className="ed-tech-cat">{categoryLabels[tech.category]}</span>
              </div>
              <span className="ed-tech-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
