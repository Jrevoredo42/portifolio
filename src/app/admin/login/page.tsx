'use client'

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, LogOut, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const isAdmin = session?.user?.role === "admin";

  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [touched, setTouched] = useState<{ username?: boolean; password?: boolean }>({});

  const usernameInvalid = Boolean(touched.username && username.trim().length === 0);
  const passwordInvalid = Boolean(touched.password && password.length === 0);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError(null);

    if (!username.trim()) {
      setTouched((prev) => ({ ...prev, username: true }));
      usernameRef.current?.focus();
      return;
    }

    if (!password) {
      setTouched((prev) => ({ ...prev, password: true }));
      passwordRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await signIn("credentials", {
        username: username.trim(),
        password,
        redirect: false,
      });

      if (!result || result.error) {
        setAuthError("Usuário ou senha inválidos. Verifique suas credenciais e tente novamente.");
        passwordRef.current?.focus();
        return;
      }

      toast.success("Autenticado como administrador!");
      router.push("/");
      router.refresh();
    } catch {
      setAuthError("Não foi possível realizar o login no momento. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ width: "100%" }}>
      <section className="ed-page-header">
        <div className="ed-container">
          <span className="ed-eyebrow">Acesso Restrito</span>
          <h1 className="ed-display-h1" style={{ marginTop: "0.55rem" }}>
            Administrador
          </h1>
          <p className="ed-lead" style={{ marginTop: "0.85rem", maxWidth: "40rem" }}>
            Entre com as credenciais administrativas para gerenciar projetos, tecnologias, certificados e experiências.
          </p>
        </div>
      </section>

      <section className="ed-band ed-band--ivory">
        <div className="ed-container" style={{ maxWidth: "560px" }}>
          {status === "authenticated" && isAdmin ? (
            <div className="ed-form-card" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div className="ed-contact-icon">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <span className="ed-eyebrow">Sessão Ativa</span>
                  <h2 className="ed-display-h3">Você está logado como Admin</h2>
                </div>
              </div>

              <p style={{ color: "var(--ink-body)", lineHeight: 1.6 }}>
                Os botões de criação já estão habilitados na página inicial (Tecnologias e Experiências), em Projetos e em Certificados.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <Link href="/" className="ed-btn ed-btn--forest">
                  Ir para Home
                </Link>
                <Link href="/projetos" className="ed-btn ed-btn--outline">
                  Projetos
                </Link>
                <Link href="/certificados" className="ed-btn ed-btn--outline">
                  Certificados
                </Link>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="ed-btn ed-btn--outline"
                >
                  <LogOut size={16} />
                  <span>Sair</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              method="POST"
              onSubmit={handleSubmit}
              noValidate
              className="ed-form-card"
              aria-labelledby="admin-login-heading"
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div className="ed-contact-icon">
                  <Lock size={19} />
                </div>
                <div>
                  <span className="ed-eyebrow">Auth.js</span>
                  <h2 id="admin-login-heading" className="ed-display-h3">
                    Entrar no Painel
                  </h2>
                </div>
              </div>

              <div className="ed-form-fields">
                {authError && (
                  <div className="ed-form-error-banner" role="alert" aria-live="polite">
                    <AlertCircle size={18} style={{ flexShrink: 0, marginTop: "0.1rem" }} />
                    <span>{authError}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="admin-username" className="ed-field-label">
                    Usuário <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={usernameRef}
                    id="admin-username"
                    name="username"
                    type="text"
                    required
                    autoComplete="username"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={username}
                    aria-invalid={usernameInvalid}
                    aria-describedby={usernameInvalid ? "admin-username-error" : undefined}
                    onBlur={() => setTouched((prev) => ({ ...prev, username: true }))}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    placeholder="admin"
                    className="ed-input"
                  />
                  <span
                    id="admin-username-error"
                    className={`ed-field-error ${usernameInvalid ? "ed-field-error--visible" : ""}`}
                  >
                    Informe o nome de usuário.
                  </span>
                </div>

                <div>
                  <label htmlFor="admin-password" className="ed-field-label">
                    Senha <span aria-hidden="true">*</span>
                  </label>
                  <div className="ed-password-wrap">
                    <input
                      ref={passwordRef}
                      id="admin-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      enterKeyHint="done"
                      value={password}
                      aria-invalid={passwordInvalid}
                      aria-describedby={passwordInvalid ? "admin-password-error" : undefined}
                      onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (authError) setAuthError(null);
                      }}
                      placeholder="••••••••••••"
                      className="ed-input"
                    />
                    <button
                      type="button"
                      className="ed-password-toggle"
                      aria-pressed={showPassword}
                      aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <span
                    id="admin-password-error"
                    className={`ed-field-error ${passwordInvalid ? "ed-field-error--visible" : ""}`}
                  >
                    Informe a senha do administrador.
                  </span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="ed-btn ed-btn--forest"
                    style={{ flex: 1 }}
                  >
                    <ShieldCheck size={18} />
                    <span>{isSubmitting ? "Autenticando..." : "Entrar como Administrador"}</span>
                  </button>
                  <Link href="/" className="ed-btn ed-btn--outline">
                    <ArrowLeft size={17} />
                    <span>Voltar</span>
                  </Link>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
