interface TechCardProps {
  name: string;
  icon: string;
  level?: number;
  description?: string;
  category?: string;
}

export function TechCard({ name, icon, level, description, category }: TechCardProps) {
  return (
    <div className="ed-tech-card">
      <div className="ed-tech-card-top">
        <div className="ed-tech-icon-box">
          {icon.startsWith("/") || icon.startsWith("http") ? (
            <img src={icon} alt={name} />
          ) : (
            <span style={{ fontSize: "1.5rem" }}>{icon}</span>
          )}
        </div>
        {category && <span className="ed-tech-cat">{category}</span>}
      </div>
      <div>
        <span className="ed-tech-name">{name}</span>
        {description && (
          <p style={{ fontSize: "0.8125rem", color: "var(--ink-muted)", marginTop: "0.25rem" }}>
            {description}
          </p>
        )}
        {level !== undefined && (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--brand-green)",
              display: "block",
              marginTop: "0.25rem",
            }}
          >
            {level}%
          </span>
        )}
      </div>
    </div>
  );
}
