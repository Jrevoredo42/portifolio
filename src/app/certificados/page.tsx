'use client'

import { useRef, useState } from "react";
import { certificates } from "@/data/mockData";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Award, ArrowLeft, ArrowRight } from "lucide-react";
import { CertificateModal } from "@/components/ui/CertificateModal";
import { Certificate } from "@/types";

const categoryLabels = {
  infra: "Infraestrutura & Redes",
  language: "Inglês como Segunda Língua",
  other: "Outros Certificados",
  frontend: "Desenvolvimento Frontend",
  backend: "Desenvolvimento Backend",
};

const certificateImages: Record<string, string> = {
  tech: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop",
  infra: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop",
  language: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&auto=format&fit=crop",
  other: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop",
  frontend: "/frontend.png",
  backend: "/backend.png",
};

export default function CertificadosPage() {
  const scrollRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCertificateClick = (cert: Certificate) => {
    setSelectedCertificate(cert);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCertificate(null);
  };

  const scroll = (category: string, direction: "left" | "right") => {
    const container = scrollRefs.current[category];
    if (!container) return;

    const scrollAmount = direction === "left" ? -380 : 380;
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const groupedCertificates = certificates.reduce((acc, cert) => {
    if (!acc[cert.category]) {
      acc[cert.category] = [];
    }
    acc[cert.category].push(cert);
    return acc;
  }, {} as Record<string, typeof certificates>);

  return (
    <div style={{ width: "100%" }}>
      <section className="ed-page-header">
        <div className="ed-container">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "1rem" }}>
            <div>
              <span className="ed-eyebrow">Formação &amp; Credenciais</span>
              <h1 className="ed-display-h1" style={{ marginTop: "0.55rem" }}>
                Certificados
              </h1>
              <p className="ed-lead" style={{ marginTop: "0.85rem", maxWidth: "40rem" }}>
                Certificações e cursos que validam minha experiência e conhecimento
              </p>
            </div>
            <span className="ed-mint-chip" style={{ padding: "0.5rem 1rem", fontSize: "0.8125rem" }}>
              {certificates.length} certificações
            </span>
          </div>
        </div>
      </section>

      <section className="ed-band ed-band--ivory">
        <div className="ed-container" style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
          {Object.entries(groupedCertificates).map(([category, certs]) => (
            <div key={category}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div>
                  <h2 className="ed-display-h3">
                    {categoryLabels[category as keyof typeof categoryLabels] || category}
                  </h2>
                </div>

                <div className="ed-gallery-arrows">
                  <button
                    type="button"
                    className="ed-icon-btn"
                    onClick={() => scroll(category, "left")}
                    aria-label={`Anterior em ${categoryLabels[category as keyof typeof categoryLabels] || category}`}
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="ed-icon-btn"
                    onClick={() => scroll(category, "right")}
                    aria-label={`Próximo em ${categoryLabels[category as keyof typeof categoryLabels] || category}`}
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>

              <div
                ref={(el) => {
                  scrollRefs.current[category] = el;
                }}
                className="ed-gallery-track"
              >
                {certs.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    className="ed-cert-card"
                    onClick={() => handleCertificateClick(cert)}
                    aria-label={`Ver certificado ${cert.title}`}
                  >
                    <div className="ed-cert-media">
                      <ImageWithFallback
                        src={certificateImages[cert.category] || cert.image}
                        alt={cert.title}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: "0.85rem",
                          right: "0.85rem",
                          width: "36px",
                          height: "36px",
                          borderRadius: "9999px",
                          backgroundColor: "var(--ink-forest)",
                          color: "var(--brand-pistachio)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Award size={18} />
                      </div>
                    </div>

                    <div className="ed-cert-body">
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.5rem",
                        }}
                      >
                        <span className="ed-eyebrow" style={{ fontSize: "0.7rem" }}>
                          {cert.organization}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.75rem",
                            color: "var(--ink-muted)",
                          }}
                        >
                          {cert.date}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          fontSize: "1.125rem",
                          lineHeight: 1.25,
                          color: "var(--ink-forest)",
                        }}
                      >
                        {cert.title}
                      </h3>

                      {cert.description && (
                        <p
                          style={{
                            fontSize: "0.875rem",
                            lineHeight: 1.5,
                            color: "var(--ink-muted)",
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            marginTop: "0.25rem",
                          }}
                        >
                          {cert.description}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CertificateModal
        certificate={selectedCertificate}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
