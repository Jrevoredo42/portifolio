'use client'

import { useEffect, useId, useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  name: string;
  file: File | null;
  onChange: (file: File | null) => void;
  accept?: string;
  required?: boolean;
  hint?: string;
}

export function ImageUploadField({
  label,
  name,
  file,
  onChange,
  accept = "image/png,image/jpeg,image/webp,image/avif",
  required = false,
  hint = "Otimizada automaticamente para WebP no envio (máx. 15 MB).",
}: ImageUploadFieldProps) {
  const inputId = useId();
  const hintId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleClear = () => {
    onChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div>
      <label htmlFor={inputId} className="ed-field-label">
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      <span id={hintId} className="ed-field-hint">
        {hint}
      </span>

      <div className="ed-upload-zone">
        {previewUrl && (
          <img
            src={previewUrl}
            alt={`Prévia de ${label}`}
            className="ed-upload-preview"
          />
        )}

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.65rem" }}>
          <input
            ref={inputRef}
            id={inputId}
            name={name}
            type="file"
            accept={accept}
            aria-describedby={hintId}
            className="ed-visually-hidden"
            onChange={(e) => {
              const selected = e.target.files?.[0] ?? null;
              onChange(selected);
            }}
          />
          <label
            htmlFor={inputId}
            className="ed-btn ed-btn--sm ed-btn--outline"
            style={{ backgroundColor: "var(--surface-pure)", cursor: "pointer" }}
          >
            <ImagePlus size={15} />
            <span>{file ? "Trocar arquivo" : "Selecionar imagem"}</span>
          </label>

          {file && (
            <>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  color: "var(--ink-muted)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "16rem",
                  whiteSpace: "nowrap",
                }}
              >
                {file.name} ({(file.size / 1024).toFixed(0)} KB)
              </span>
              <button
                type="button"
                onClick={handleClear}
                className="ed-btn ed-btn--sm ed-btn--outline"
                aria-label={`Remover ${label}`}
              >
                <Trash2 size={14} />
                <span>Remover</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
