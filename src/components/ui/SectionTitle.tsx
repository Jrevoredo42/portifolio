import { useInViewReveal } from "@/hooks/useAnimation";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  align?: "left" | "center" | "right";
}

export function SectionTitle({
  title,
  subtitle,
  eyebrow,
  align = "left",
}: SectionTitleProps) {
  const ref = useInViewReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`ed-section-head ed-reveal ${
        align === "center" ? "ed-section-head--center" : ""
      }`}
    >
      {eyebrow && <span className="ed-eyebrow">{eyebrow}</span>}
      <h2 className="ed-display-h2">{title}</h2>
      {subtitle && (
        <p className="ed-lead" style={{ maxWidth: "38rem" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
