import Reveal from "./Reveal";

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
  const sectionClassName = `section ${plain ? "section--plain" : ""} ${className}`.trim();

  return (
    <section
      className={sectionClassName}
      id={id}
      aria-labelledby={headingId ?? `${id}-heading`}
    >
      <div className="container">
        <Reveal className="section-header">
          {label ? (
            <span
              className="section-label reveal-stagger"
              style={{ "--stagger-index": 0 }}
            >
              {label}
            </span>
          ) : null}
          {title ? (
            <h2
              className="section-title reveal-stagger"
              id={headingId ?? `${id}-heading`}
              style={{ "--stagger-index": 1 }}
            >
              {title}
            </h2>
          ) : null}
          {intro ? (
            <p
              className="section-intro reveal-stagger"
              style={{ "--stagger-index": 2 }}
            >
              {intro}
            </p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
