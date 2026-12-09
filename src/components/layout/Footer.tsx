'use client'

import Link from "next/link";
import { Github, Linkedin, Mail, Instagram, ShieldCheck, LogOut } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

export function Footer() {
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "admin";

  const socialLinks = [
    { icon: Github, url: "https://github.com/Jrevoredo42", label: "GitHub" },
    { icon: Linkedin, url: "https://linkedin.com/in/joao-revoredo", label: "LinkedIn" },
    { icon: Instagram, url: "https://instagram.com/j.revoredo", label: "Instagram" },
    { icon: Mail, url: "mailto:devoredo42@gmail.com", label: "Email" },
  ];

  return (
    <footer className="ed-footer">
      <div className="ed-container">
        <div className="ed-footer-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.875rem",
                  color: "var(--brand-pistachio)",
                  padding: "0.35rem 0.65rem",
                  borderRadius: "10px",
                  border: "1px solid rgba(199, 232, 169, 0.28)",
                }}
              >
                &lt;/&gt;
              </span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                  letterSpacing: "-0.025em",
                  color: "var(--surface-ivory)",
                }}
              >
                João Revoredo
              </span>
            </div>
            <p
              style={{
                color: "rgba(246, 244, 238, 0.74)",
                fontSize: "0.95rem",
                maxWidth: "24rem",
                lineHeight: 1.6,
              }}
            >
              Engenheiro de Software Full Stack
              <br />
              Transformando ideias em soluções digitais
            </p>
          </div>

          <div>
            <h3 className="ed-footer-heading">Links Rápidos</h3>
            <ul className="ed-footer-links">
              <li>
                <Link href="/" className="ed-footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="ed-footer-link">
                  Sobre Mim
                </Link>
              </li>
              <li>
                <Link href="/projetos" className="ed-footer-link">
                  Projetos
                </Link>
              </li>
              <li>
                <Link href="/certificados" className="ed-footer-link">
                  Certificados
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="ed-footer-heading">Conecte-se</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-icon-btn ed-icon-btn--dark"
                  aria-label={social.label}
                  title={social.label}
                >
                  <social.icon size={19} />
                </a>
              ))}
            </div>

            <div
              style={{
                marginTop: "1.25rem",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.6rem",
              }}
            >
              {isAdmin ? (
                <>
                  <span className="ed-admin-pill">
                    <ShieldCheck size={14} />
                    Admin ativo
                  </span>
                  <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="ed-btn ed-btn--sm ed-btn--outline-dark"
                  >
                    <LogOut size={14} />
                    <span>Sair</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/admin/login"
                  className="ed-btn ed-btn--sm ed-btn--outline-dark"
                >
                  <ShieldCheck size={15} />
                  <span>Administrador</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="ed-footer-bottom">
          <p>© {new Date().getFullYear()} João Revoredo. Todos os direitos reservados.</p>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>
            Desenvolvido com{" "}
            <span style={{ color: "var(--brand-pistachio)" }} aria-hidden="true">
              ❤
            </span>{" "}
            usando Next.js, TypeScript &amp; Design Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
