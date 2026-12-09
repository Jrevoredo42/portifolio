'use client'

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

export function Header({ logoUrl = "/logo.svg" }: { logoUrl?: string }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Sobre", href: "/sobre" },
    { label: "Projetos", href: "/projetos" },
    { label: "Certificados", href: "/certificados" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`ed-header ${isScrolled ? "ed-header--scrolled" : ""} ${isMobileMenuOpen ? "ed-header--open" : ""
        }`}
    >
      <div className="ed-container">
        <div className="ed-header-inner">
          <Link href="/" className="ed-brand">
            <span className="ed-brand-mark">
              <img src={logoUrl} alt="João Revoredo" />
            </span>
            <span className="ed-brand-name">João Revoredo</span>
          </Link>

          <nav aria-label="Navegação principal" className="ed-nav-desktop">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`ed-nav-link ${isActive(item.href) ? "ed-nav-link--active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ed-header-actions">
            <a
              href="/curriculo/curriculo-revoredo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ed-btn ed-btn--sm ed-btn--outline"
            >
              Currículo
            </a>
            <Link href="/#contato" className="ed-btn ed-btn--sm ed-btn--forest">
              Contato
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <button
            type="button"
            className="ed-mobile-toggle"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav aria-label="Menu mobile" className="ed-mobile-drawer">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`ed-mobile-link ${isActive(item.href) ? "ed-mobile-link--active" : ""
                  }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={17} />
              </Link>
            ))}
            <div className="ed-mobile-actions">
              <a
                href="/curriculo/curriculo-revoredo.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn ed-btn--sm ed-btn--outline"
              >
                Currículo
              </a>
              <Link
                href="/#contato"
                onClick={() => setIsMobileMenuOpen(false)}
                className="ed-btn ed-btn--sm ed-btn--forest"
              >
                Contato
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
