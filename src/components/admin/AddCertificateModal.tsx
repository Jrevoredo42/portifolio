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
import type { Certificate } from "@/types";

interface AddCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (certificate: Certificate) => void;
}

export function AddCertificateModal({ isOpen, onClose, onCreated }: AddCertificateModalProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [date, setDate] = useState(String(new Date().getFullYear()));
  const [category, setCategory] = useState<Certificate["category"]>("infra");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setTitle("");
    setOrganization("");
    setDate(String(new Date().getFullYear()));
    setCategory("infra");
    setDescription("");
    setUrl("");
    setImageFile(null);
    setCoverFile(null);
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

    if (!imageFile) {
      setError("Selecione a imagem do certificado.");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.set("title", title.trim());
      formData.set("organization", organization.trim());
      formData.set("date", date.trim());
      formData.set("category", category);
      if (description.trim()) formData.set("description", description.trim());
      if (url.trim()) formData.set("url", url.trim());
      formData.set("image", imageFile);
      if (coverFile) formData.set("coverImage", coverFile);

      const response = await fetch("/api/admin/certificates", {
        method: "POST",
        body: formData,
      });

      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Não foi possível cadastrar o certificado.");
        return;
      }

      onCreated(payload as Certificate);
      toast.success("Certificado adicionado com sucesso!");
      resetForm();
      onClose();
      router.refresh();
    } catch {
      setError("Erro de conexão ao salvar certificado.");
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
                Adicionar Certificado
              </DialogTitle>
              <DialogDescription style={{ textAlign: "left", color: "var(--ink-muted)" }}>
                O certificado será otimizado em WebP e salvo no Supabase Storage.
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
                <label htmlFor="cert-title" className="ed-field-label">
                  Título do Certificado <span aria-hidden="true">*</span>
                </label>
                <input
                  id="cert-title"
                  name="title"
                  type="text"
                  required
                  minLength={2}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex.: Arquitetura Cloud AWS"
                  className="ed-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "0.85rem" }}>
                <div>
                  <label htmlFor="cert-org" className="ed-field-label">
                    Instituição <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="cert-org"
                    name="organization"
                    type="text"
                    required
                    minLength={2}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Cesar School / Rocketseat"
                    className="ed-input"
                  />
                </div>

                <div>
                  <label htmlFor="cert-date" className="ed-field-label">
                    Ano / Data <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="cert-date"
                    name="date"
                    type="text"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="2026"
                    className="ed-input"
                  />
                </div>

                <div>
                  <label htmlFor="cert-category" className="ed-field-label">
                    Categoria <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="cert-category"
                    name="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Certificate["category"])}
                    className="ed-select"
                  >
                    <option value="infra">Infraestrutura &amp; Redes</option>
                    <option value="frontend">Desenvolvimento Frontend</option>
                    <option value="backend">Desenvolvimento Backend</option>
                    <option value="ai">AI</option>
                    <option value="language">Inglês como Segunda Língua</option>
                    <option value="other">Outros Certificados</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.85rem" }}>
                <ImageUploadField
                  label="Imagem do Certificado"
                  name="image"
                  file={imageFile}
                  onChange={setImageFile}
                  required
                />
                <ImageUploadField
                  label="Capa do Card (Opcional)"
                  name="coverImage"
                  file={coverFile}
                  onChange={setCoverFile}
                  hint="Se omitida, usa a capa padrão da categoria ou a própria imagem."
                />
              </div>

              <div>
                <label htmlFor="cert-desc" className="ed-field-label">
                  Descrição (Opcional)
                </label>
                <textarea
                  id="cert-desc"
                  name="description"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Resumo dos conteúdos abordados na certificação"
                  className="ed-textarea"
                />
              </div>

              <div>
                <label htmlFor="cert-url" className="ed-field-label">
                  URL de Validação / Credencial (Opcional)
                </label>
                <input
                  id="cert-url"
                  name="url"
                  type="url"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="ed-input"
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
                  <span>{isSubmitting ? "Salvando..." : "Salvar Certificado"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
