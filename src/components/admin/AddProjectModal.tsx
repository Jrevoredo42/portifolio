'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Plus } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { Project } from "@/types";

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (project: Project) => void;
}

export function AddProjectModal({ isOpen, onClose, onCreated }: AddProjectModalProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Project["category"]>("fullstack");
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [features, setFeatures] = useState("");
  const [challenges, setChallenges] = useState("");
  const [results, setResults] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [cardImage, setCardImage] = useState<File | null>(null);
  const [modalImage, setModalImage] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setTitle("");
    setCategory("fullstack");
    setYear(String(new Date().getFullYear()));
    setDescription("");
    setLongDescription("");
    setTechnologies("");
    setFeatures("");
    setChallenges("");
    setResults("");
    setDemoUrl("");
    setGithubUrl("");
    setCardImage(null);
    setModalImage(null);
    setError(null);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open && !isSubmitting) {
      resetForm();
      onClose();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!cardImage) {
      setError("Selecione a imagem principal do projeto.");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.set("title", title.trim());
      formData.set("category", category);
      formData.set("year", year);
      formData.set("description", description.trim());
      formData.set("longDescription", longDescription.trim());
      formData.set("technologies", technologies);
      formData.set("features", features);
      if (challenges.trim()) formData.set("challenges", challenges.trim());
      if (results.trim()) formData.set("results", results.trim());
      if (demoUrl.trim()) formData.set("demoUrl", demoUrl.trim());
      if (githubUrl.trim()) formData.set("githubUrl", githubUrl.trim());
      formData.set("image", cardImage);
      if (modalImage) formData.set("modalImage", modalImage);

      const response = await fetch("/api/admin/projects", {
        method: "POST",
        body: formData,
      });

      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Não foi possível cadastrar o projeto.");
        return;
      }

      onCreated(payload as Project);
      toast.success("Projeto adicionado com sucesso!");
      resetForm();
      onClose();
      router.refresh();
    } catch {
      setError("Erro de conexão ao salvar projeto.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="ed-modal-content max-w-2xl p-0 overflow-hidden">
        <div className="ed-modal-scroll">
          <div style={{ padding: "clamp(1.5rem, 3.5vw, 2.25rem)" }}>
            <DialogHeader style={{ marginBottom: "1.25rem", paddingRight: "2rem" }}>
              <span className="ed-eyebrow">Administração</span>
              <DialogTitle className="ed-display-h3" style={{ textAlign: "left" }}>
                Adicionar Novo Projeto
              </DialogTitle>
              <DialogDescription style={{ textAlign: "left", color: "var(--ink-muted)" }}>
                As imagens serão otimizadas automaticamente e armazenadas no Supabase Storage.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {error && (
                <div className="ed-form-error-banner" role="alert" aria-live="polite">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: "0.1rem" }} />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label htmlFor="proj-title" className="ed-field-label">
                  Título do Projeto <span aria-hidden="true">*</span>
                </label>
                <input
                  id="proj-title"
                  name="title"
                  type="text"
                  required
                  minLength={2}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex.: Plataforma Cultural"
                  className="ed-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.85rem" }}>
                <div>
                  <label htmlFor="proj-category" className="ed-field-label">
                    Categoria <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="proj-category"
                    name="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Project["category"])}
                    className="ed-select"
                  >
                    <option value="fullstack">Full Stack</option>
                    <option value="web">Web</option>
                    <option value="mobile">Mobile</option>
                    <option value="languages">Linguagens</option>
                    <option value="design">Design</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="proj-year" className="ed-field-label">
                    Ano <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="proj-year"
                    name="year"
                    type="text"
                    inputMode="numeric"
                    pattern="\d{4}"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2026"
                    className="ed-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="proj-desc" className="ed-field-label">
                  Descrição Curta <span aria-hidden="true">*</span>
                </label>
                <input
                  id="proj-desc"
                  name="description"
                  type="text"
                  required
                  minLength={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Resumo exibido nos cards"
                  className="ed-input"
                />
              </div>

              <div>
                <label htmlFor="proj-long-desc" className="ed-field-label">
                  Descrição Completa <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="proj-long-desc"
                  name="longDescription"
                  required
                  minLength={10}
                  rows={3}
                  value={longDescription}
                  onChange={(e) => setLongDescription(e.target.value)}
                  placeholder="Detalhes completos exibidos ao abrir o modal"
                  className="ed-textarea"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.85rem" }}>
                <ImageUploadField
                  label="Imagem do Card"
                  name="image"
                  file={cardImage}
                  onChange={setCardImage}
                  required
                />
                <ImageUploadField
                  label="Imagem do Modal (Opcional)"
                  name="modalImage"
                  file={modalImage}
                  onChange={setModalImage}
                  hint="Se omitida, usa a imagem do card no modal."
                />
              </div>

              <div>
                <label htmlFor="proj-techs" className="ed-field-label">
                  Tecnologias (separadas por vírgula)
                </label>
                <input
                  id="proj-techs"
                  name="technologies"
                  type="text"
                  value={technologies}
                  onChange={(e) => setTechnologies(e.target.value)}
                  placeholder="Next.js, TypeScript, Supabase, Docker"
                  className="ed-input"
                />
              </div>

              <div>
                <label htmlFor="proj-features" className="ed-field-label">
                  Funcionalidades Principais (uma por linha)
                </label>
                <textarea
                  id="proj-features"
                  name="features"
                  rows={3}
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  placeholder={"Autenticação com Auth.js\nDashboard administrativo"}
                  className="ed-textarea"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.85rem" }}>
                <div>
                  <label htmlFor="proj-demo" className="ed-field-label">
                    URL do Projeto (Opcional)
                  </label>
                  <input
                    id="proj-demo"
                    name="demoUrl"
                    type="url"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={demoUrl}
                    onChange={(e) => setDemoUrl(e.target.value)}
                    placeholder="https://meuprojeto.com"
                    className="ed-input"
                  />
                </div>
                <div>
                  <label htmlFor="proj-github" className="ed-field-label">
                    URL do GitHub (Opcional)
                  </label>
                  <input
                    id="proj-github"
                    name="githubUrl"
                    type="url"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="ed-input"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.85rem" }}>
                <div>
                  <label htmlFor="proj-challenges" className="ed-field-label">
                    Desafios (Opcional)
                  </label>
                  <textarea
                    id="proj-challenges"
                    name="challenges"
                    rows={2}
                    value={challenges}
                    onChange={(e) => setChallenges(e.target.value)}
                    className="ed-textarea"
                  />
                </div>
                <div>
                  <label htmlFor="proj-results" className="ed-field-label">
                    Resultados (Opcional)
                  </label>
                  <textarea
                    id="proj-results"
                    name="results"
                    rows={2}
                    value={results}
                    onChange={(e) => setResults(e.target.value)}
                    className="ed-textarea"
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "0.5rem" }}>
                <button
                  type="button"
                  onClick={() => handleOpenChange(false)}
                  disabled={isSubmitting}
                  className="ed-btn ed-btn--outline"
                >
                  Cancelar
                </button>
                <button type="submit" disabled={isSubmitting} className="ed-btn ed-btn--forest">
                  <Plus size={17} />
                  <span>{isSubmitting ? "Salvando..." : "Salvar Projeto"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
