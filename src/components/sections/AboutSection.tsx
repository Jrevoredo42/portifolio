'use client'

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useInViewReveal } from "@/hooks/useAnimation";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

interface AboutSectionProps {
  imageUrl: string;
  certificatesCount: number;
  technologiesCount: number;
}

export function AboutSection({
  imageUrl,
  certificatesCount,
  technologiesCount,
}: AboutSectionProps) {
  const mediaRef = useInViewReveal<HTMLDivElement>();
  const cardRef = useInViewReveal<HTMLDivElement>();
  const metricsRef = useInViewReveal<HTMLDivElement>();

  return (
    <section className="ed-band ed-band--sage">
      <div className="ed-container">
        <div className="ed-about-overlap">
          <div ref={mediaRef} className="ed-about-media ed-reveal">
            <ImageWithFallback
              src={imageUrl}
              alt="João Revoredo apresentando solução tecnológica"
            />
          </div>

          <div ref={cardRef} className="ed-about-card ed-reveal">
            <span className="ed-eyebrow ed-eyebrow--light">Sobre Mim</span>
            <h2 className="ed-about-card-title">
              Engenheiro de Software Full Stack
            </h2>
            <p
              style={{
                color: "var(--brand-pistachio)",
                fontSize: "0.95rem",
                fontWeight: 500,
              }}
            >
              Conheça um pouco mais sobre minha jornada e experiência
            </p>
            <div className="ed-about-card-copy">
              <p>
                Sou um desenvolvedor apaixonado por tecnologia com mais de 5 anos de
                experiência em desenvolvimento de software. Especializado em criar
                soluções escaláveis e performáticas usando tecnologias modernas do
                mercado.
              </p>
              <p>
                Minha jornada começou com curiosidade sobre como as coisas funcionam, o
                que me levou a explorar programação, desenvolvimento web, mobile e muito
                mais. Hoje, trabalho com stacks completas, desde o front-end até o
                back-end e infraestrutura.
              </p>
              <p>
                Além da programação me desempenho como Pesquisador e produtor Cultural,
                atuando com inovação tecnológica em projetos culturais.
              </p>
            </div>
            <div style={{ paddingTop: "0.5rem" }}>
              <Link href="/sobre" className="ed-btn ed-btn--pistachio">
                <span>Conhecer Minha História</span>
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>

        <div ref={metricsRef} className="ed-metrics-strip ed-reveal">
          <div className="ed-metric-item">
            <span className="ed-metric-value">5+</span>
            <span className="ed-metric-label">Anos de Experiência</span>
          </div>
          <div className="ed-metric-item">
            <span className="ed-metric-value ed-metric-value--compact">
              Desenvolvimento ponta-a-ponta
            </span>
            <span className="ed-metric-label">Diversos projetos Concluídos</span>
          </div>
          <div className="ed-metric-item">
            <span className="ed-metric-value">{certificatesCount}+</span>
            <span className="ed-metric-label">Certificados</span>
          </div>
          <div className="ed-metric-item">
            <span className="ed-metric-value">{technologiesCount}+</span>
            <span className="ed-metric-label">Tecnologias</span>
          </div>
        </div>
      </div>
    </section>
  );
}
