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
import type { WorkExperience } from "@/types";

interface AddExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (experience: WorkExperience) => void;
}

export function AddExperienceModal({ isOpen, onClose, onCreated }: AddExperienceModalProps) {
  const router = useRouter();
  const [position, setPosition] = useState("");
  const [company, setCompany] = useState("");
  const [period, setPeriod] = useState("");
  const [description, setDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [achievements, setAchievements] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setPosition("");
    setCompany("");
    setPeriod("");
    setDescription("");
    setTechnologies("");
    setAchievements("");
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
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/experiences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          position: position.trim(),
          company: company.trim(),
          period: period.trim(),
          description: description.trim(),
          technologies: technologies
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          achievements: achievements
            .split(/\r?\n/)
            .map((a) => a.trim())
            .filter(Boolean),
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Não foi possível cadastrar a experiência.");
        return;
      }

      onCreated(payload as WorkExperience);
      toast.success("Experiência adicionada com sucesso!");
      resetForm();
      onClose();
      router.refresh();
    } catch {
      setError("Erro de conexão ao salvar experiência.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="ed-modal-content max-w-xl p-0 overflow-hidden">
        <div className="ed-modal-scroll">
          <div style={{ padding: "clamp(1.5rem, 3.5vw, 2.25rem)" }}>
            <DialogHeader style={{ marginBottom: "1.25rem", paddingRight: "2rem" }}>
              <span className="ed-eyebrow">Administração</span>
              <DialogTitle className="ed-display-h3" style={{ textAlign: "left" }}>
                Adicionar Experiência
              </DialogTitle>
              <DialogDescription style={{ textAlign: "left", color: "var(--ink-muted)" }}>
                Cadastre um novo marco profissional ou acadêmico na sua trajetória.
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
                <label htmlFor="exp-position" className="ed-field-label">
                  Cargo / Formação <span aria-hidden="true">*</span>
                </label>
                <input
                  id="exp-position"
                  name="position"
                  type="text"
                  required
                  minLength={2}
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  placeholder="Ex.: Engenheiro de Software Sênior"
                  className="ed-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.85rem" }}>
                <div>
                  <label htmlFor="exp-company" className="ed-field-label">
                    Empresa / Instituição <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="exp-company"
                    name="company"
                    type="text"
                    required
                    minLength={2}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Ex.: Empresa Tech"
                    className="ed-input"
                  />
                </div>

                <div>
                  <label htmlFor="exp-period" className="ed-field-label">
                    Período <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="exp-period"
                    name="period"
                    type="text"
                    required
                    minLength={2}
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    placeholder="2025 - atual"
                    className="ed-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="exp-desc" className="ed-field-label">
                  Descrição <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="exp-desc"
                  name="description"
                  required
                  minLength={5}
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Principais responsabilidades e entregas"
                  className="ed-textarea"
                />
              </div>

              <div>
                <label htmlFor="exp-techs" className="ed-field-label">
                  Tecnologias (separadas por vírgula)
                </label>
                <input
                  id="exp-techs"
                  name="technologies"
                  type="text"
                  value={technologies}
                  onChange={(e) => setTechnologies(e.target.value)}
                  placeholder="React, Node.js, AWS, Kubernetes"
                  className="ed-input"
                />
              </div>

              <div>
                <label htmlFor="exp-achievements" className="ed-field-label">
                  Conquistas (uma por linha, opcional)
                </label>
                <textarea
                  id="exp-achievements"
                  name="achievements"
                  rows={3}
                  value={achievements}
                  onChange={(e) => setAchievements(e.target.value)}
                  placeholder={"Reduziu latência em 40%\nLiderou arquitetura de microsserviços"}
                  className="ed-textarea"
                />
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
                  <span>{isSubmitting ? "Salvando..." : "Salvar Experiência"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
