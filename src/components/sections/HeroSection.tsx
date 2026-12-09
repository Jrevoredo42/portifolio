'use client'

import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail, FileText } from "lucide-react";

export function HeroSection({ portraitUrl }: { portraitUrl: string }) {
  return (
    <section className="ed-hero">
      <div className="ed-container">
        <div className="ed-hero-stage">
          <div
            className="ed-hero-meta ed-hero-fade"
            style={{ "--delay": "0ms" } as React.CSSProperties}
          >
            <span className="ed-hero-meta-item">
              <span className="ed-hero-dot" aria-hidden="true" />
              Garanhuns, PE · Brasil
            </span>
            <span className="ed-hero-meta-item">Full Stack · DevOps · Cultura</span>
          </div>

          <div className="ed-hero-grid">
            <div>
              <div
                className="ed-hero-eyebrow ed-hero-fade"
                style={{ "--delay": "0ms" } as React.CSSProperties}
              >
                <span>Olá, eu sou</span>
                <span aria-hidden="true">·</span>
                <span className="ed-serif-accent" style={{ fontSize: "0.95rem" }}>
                  João Revoredo
                </span>
              </div>

              <h1
                className="ed-display-h1 ed-hero-title ed-hero-stagger"
                style={{ "--delay": "0ms" } as React.CSSProperties}
              >
                Engenheiro de
                <br />
                <span className="ed-hero-accent">Software</span>
              </h1>

              <p
                className="ed-lead ed-hero-subtitle ed-hero-stagger"
                style={{ "--delay": "90ms" } as React.CSSProperties}
              >
                Full Stack especializado em criar experiências digitais incríveis e
                soluções tecnológicas inovadoras.
              </p>

              <div
                className="ed-hero-cta-row ed-hero-stagger"
                style={{ "--delay": "160ms" } as React.CSSProperties}
              >
                <Link href="/projetos" className="ed-btn ed-btn--forest">
                  <span>Ver Projetos</span>
                  <ArrowUpRight size={18} />
                </Link>
                <Link href="/sobre" className="ed-btn ed-btn--outline">
                  Sobre Mim
                </Link>
              </div>

              <div
                className="ed-hero-socials ed-hero-stagger"
                style={{ "--delay": "210ms" } as React.CSSProperties}
              >
                <a
                  href="https://github.com/Jrevoredo42"
                  target="_blank"
                  title="GitHub"
                  aria-label="GitHub"
                  rel="noopener noreferrer"
                  className="ed-icon-btn"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/joao-revoredo"
                  target="_blank"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                  rel="noopener noreferrer"
                  className="ed-icon-btn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:devoredo42@gmail.com"
                  title="Email"
                  aria-label="Email"
                  className="ed-icon-btn"
                >
                  <Mail size={20} />
                </a>
                <a
                  href="/curriculo/curriculo-revoredo.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Currículo"
                  aria-label="Currículo em PDF"
                  className="ed-icon-btn"
                >
                  <FileText size={20} />
                </a>
              </div>
            </div>

            <div className="ed-hero-portrait-wrap">
              <div className="ed-hero-portrait ed-hero-curtain">
                <img
                  src={portraitUrl}
                  alt="João Revoredo — Engenheiro de Software Full Stack"
                />
                <div className="ed-hero-caption">
                  <span className="ed-hero-caption-title">João Revoredo</span>
                  <span className="ed-hero-caption-meta">5+ anos · Ponta-a-ponta</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
