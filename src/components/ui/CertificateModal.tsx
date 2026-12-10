'use client'

import { Award, ExternalLink, Calendar, Building2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Certificate } from "@/types";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

interface CertificateModalProps {
  certificate: Certificate | null;
  isOpen: boolean;
  onClose: () => void;
}

const categoryLabels: Record<string, string> = {
  tech: "Tecnologia & Programação",
  infra: "Infraestrutura & Redes",
  language: "Inglês como Segunda Língua",
  frontend: "Desenvolvimento Frontend",
  backend: "Desenvolvimento Backend",
  ai: "AI",
  other: "Outros Certificados",
};

export function CertificateModal({ certificate, isOpen, onClose }: CertificateModalProps) {
  if (!certificate) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="ed-modal-content max-w-3xl p-0 overflow-hidden">
        <div className="ed-modal-scroll">
          <div style={{ padding: "clamp(1.5rem, 3.5vw, 2.5rem)" }}>
            <DialogHeader style={{ marginBottom: "1.5rem", paddingRight: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "9999px",
                    backgroundColor: "var(--surface-mint)",
                    color: "var(--brand-green)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Award size={20} />
                </div>
                <span className="ed-mint-chip">
                  {categoryLabels[certificate.category] || certificate.category}
                </span>
              </div>

              <DialogTitle
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.45rem, 2.5vw, 2rem)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  fontWeight: 700,
                  color: "var(--ink-forest)",
                  textAlign: "left",
                }}
              >
                {certificate.title}
              </DialogTitle>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "1rem",
                  marginTop: "0.75rem",
                  fontSize: "0.875rem",
                  color: "var(--ink-muted)",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <Building2 size={15} />
                  {certificate.organization}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <Calendar size={15} />
                  {certificate.date}
                </span>
              </div>
            </DialogHeader>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div
                style={{
                  borderRadius: "18px",
                  overflow: "hidden",
                  border: "1px solid var(--line-subtle)",
                  backgroundColor: "var(--surface-cream)",
                }}
              >
                <ImageWithFallback
                  src={certificate.image}
                  alt={certificate.title}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: "60vh",
                    objectFit: "contain",
                  }}
                />
              </div>

              {certificate.description && (
                <div>
                  <h3 className="ed-eyebrow" style={{ marginBottom: "0.5rem" }}>
                    Descrição
                  </h3>
                  <p style={{ color: "var(--ink-body)", lineHeight: 1.7 }}>
                    {certificate.description}
                  </p>
                </div>
              )}

              {certificate.url && (
                <div style={{ display: "flex", justifyContent: "flex-start" }}>
                  <a
                    href={certificate.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-btn ed-btn--forest"
                  >
                    <ExternalLink size={17} />
                    <span>Ver Certificado Original</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
