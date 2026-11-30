'use client'

import { useState } from "react";
import { useInViewReveal } from "@/hooks/useAnimation";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";

export function ContactSection() {
  const sectionRef = useInViewReveal<HTMLDivElement>();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `Olá! Meu nome é *${formData.name}*

Email: ${formData.email}

${formData.message}`;

    const phoneNumber = "5587981009469";

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    );

    toast.success("Redirecionando para o WhatsApp...", {
      description: "Continue a conversa pelo WhatsApp!",
    });

    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contato" className="ed-band ed-band--sage">
      <div className="ed-container">
        <div ref={sectionRef} className="ed-contact-grid ed-reveal">
          <div>
            <span className="ed-eyebrow">Contato</span>
            <h2 className="ed-display-h2" style={{ marginTop: "0.45rem" }}>
              Vamos trabalhar juntos?
            </h2>
            <p className="ed-lead" style={{ marginTop: "0.75rem", color: "var(--ink-body)" }}>
              Estou sempre aberto a discutir novos projetos, ideias criativas ou
              oportunidades de fazer parte da sua visão.
            </p>

            <div className="ed-contact-cards">
              <div className="ed-contact-row">
                <div className="ed-contact-icon">
                  <Mail size={19} />
                </div>
                <div>
                  <div className="ed-contact-label">Email</div>
                  <a href="mailto:devoredo42@gmail.com" className="ed-contact-value">
                    devoredo42@gmail.com
                  </a>
                </div>
              </div>

              <div className="ed-contact-row">
                <div className="ed-contact-icon">
                  <Phone size={19} />
                </div>
                <div>
                  <div className="ed-contact-label">Telefone</div>
                  <a href="tel:+5587981009469" className="ed-contact-value">
                    +55 (87) 9.8100-9469
                  </a>
                </div>
              </div>

              <div className="ed-contact-row">
                <div className="ed-contact-icon">
                  <MapPin size={19} />
                </div>
                <div>
                  <div className="ed-contact-label">Localização</div>
                  <p className="ed-contact-value">Garanhuns, PE - Brasil</p>
                </div>
              </div>
            </div>

            <div>
              <span className="ed-eyebrow" style={{ display: "block", marginBottom: "0.75rem" }}>
                Redes Sociais
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {[
                  { name: "GitHub", url: "https://github.com/Jrevoredo42" },
                  { name: "LinkedIn", url: "https://linkedin.com/in/joao-revoredo" },
                  { name: "Instagram", url: "https://instagram.com/j.revoredo" },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-btn ed-btn--sm ed-btn--outline"
                    style={{ backgroundColor: "var(--surface-pure)" }}
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="ed-form-card">
            <span className="ed-eyebrow">Informações de Contato</span>
            <h3 className="ed-display-h3" style={{ marginTop: "0.4rem" }}>
              Envie uma Mensagem
            </h3>

            <div className="ed-form-fields">
              <div>
                <label htmlFor="name" className="ed-field-label">
                  Nome
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  required
                  className="ed-input"
                />
              </div>

              <div>
                <label htmlFor="email" className="ed-field-label">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  required
                  className="ed-input"
                />
              </div>

              <div>
                <label htmlFor="message" className="ed-field-label">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  enterKeyHint="send"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Conte-me sobre seu projeto ou ideia..."
                  required
                  className="ed-textarea"
                />
              </div>

              <button type="submit" className="ed-btn ed-btn--forest" style={{ width: "100%" }}>
                <Send size={18} />
                <span>Enviar Mensagem</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
