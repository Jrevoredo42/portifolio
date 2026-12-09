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
import type { TechStack } from "@/types";

interface AddTechnologyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (tech: TechStack) => void;
}

export function AddTechnologyModal({ isOpen, onClose, onCreated }: AddTechnologyModalProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [category, setCategory] = useState<TechStack["category"]>("frontend");
  const [level, setLevel] = useState("");
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setName("");
    setCategory("frontend");
    setLevel("");
    setIconFile(null);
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

    if (!iconFile) {
      setError("Selecione o ícone da tecnologia.");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.set("name", name.trim());
      formData.set("category", category);
      if (level.trim()) formData.set("level", level.trim());
      formData.set("icon", iconFile);

      const response = await fetch("/api/admin/technologies", {
        method: "POST",
        body: formData,
      });

      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Não foi possível cadastrar a tecnologia.");
        return;
      }

      onCreated(payload as TechStack);
      toast.success("Tecnologia adicionada com sucesso!");
      resetForm();
      onClose();
      router.refresh();
    } catch {
      setError("Erro de conexão ao salvar tecnologia.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="ed-modal-content max-w-lg p-0 overflow-hidden">
        <div className="ed-modal-scroll">
          <div style={{ padding: "clamp(1.5rem, 3.5vw, 2.25rem)" }}>
            <DialogHeader style={{ marginBottom: "1.25rem", paddingRight: "2rem" }}>
              <span className="ed-eyebrow">Administração</span>
              <DialogTitle className="ed-display-h3" style={{ textAlign: "left" }}>
                Adicionar Tecnologia
              </DialogTitle>
              <DialogDescription style={{ textAlign: "left", color: "var(--ink-muted)" }}>
                Envie um ícone SVG (preservado) ou imagem raster (otimizada para WebP 256px).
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
                <label htmlFor="tech-name" className="ed-field-label">
                  Nome da Tecnologia <span aria-hidden="true">*</span>
                </label>
                <input
                  id="tech-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Redis"
                  className="ed-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "0.85rem" }}>
                <div>
                  <label htmlFor="tech-category" className="ed-field-label">
                    Categoria <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="tech-category"
                    name="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TechStack["category"])}
                    className="ed-select"
                  >
                    <option value="frontend">Front-end</option>
                    <option value="backend">Back-end</option>
                    <option value="languages">Linguagens</option>
                    <option value="database">Banco de Dados</option>
                    <option value="devops">DevOps</option>
                    <option value="design">Design</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="tech-level" className="ed-field-label">
                    Nível 0–100 (Opcional)
                  </label>
                  <input
                    id="tech-level"
                    name="level"
                    type="text"
                    inputMode="numeric"
                    pattern="^(100|[1-9]?\d)$"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    placeholder="90"
                    className="ed-input"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Ícone da Tecnologia"
                name="icon"
                file={iconFile}
                onChange={setIconFile}
                accept="image/svg+xml,image/png,image/jpeg,image/webp,image/avif"
                required
                hint="Aceita SVG, PNG, JPG, WebP ou AVIF."
              />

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
                  <span>{isSubmitting ? "Salvando..." : "Salvar Tecnologia"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
