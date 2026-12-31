import { about } from "@/app/data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" label="04 / About" title="About Me">
      <Reveal>
        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className="reveal-stagger"
                style={{ "--stagger-index": index + 1 }}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="about-facts">
            {about.facts.map((fact, index) => (
              <div
                className="about-fact reveal-stagger"
                key={fact.label}
                style={{ "--stagger-index": index + 2 }}
              >
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </Section>
  );
}
