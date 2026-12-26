export default function Section({
  id,
  label,
  title,
  intro,
  plain = false,
  children,
  headingId,
  className = "",
}) {
  const headingClassName = `section ${plain ? "section--plain" : ""} ${className}`.trim();

  return (
    <section
      className={headingClassName}
      id={id}
      aria-labelledby={headingId ?? `${id}-heading`}
    >
      <div className="container">
        <div className="section-header">
          {label ? <span className="section-label">{label}</span> : null}
          {title ? (
            <h2 className="section-title" id={headingId ?? `${id}-heading`}>
              {title}
            </h2>
          ) : null}
          {intro ? <p className="section-intro">{intro}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
