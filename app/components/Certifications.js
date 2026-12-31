import { certifications } from "@/app/data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Certifications() {
  return (
    <Section
      id="certifications"
      label="06 / Credentials"
      title="Certifications"
    >
      <Reveal>
        <div className="row-list">
          {certifications.map((item, index) => (
            <div
              className="info-row reveal-stagger"
              key={`${item.title}-${item.issuer}`}
              style={{ "--stagger-index": index + 1 }}
            >
              <div>
                <h3 className="info-row-title">{item.title}</h3>
                <p className="info-row-meta">{item.issuer}</p>
                {item.note ? <p className="info-row-note">{item.note}</p> : null}
              </div>
              <p className="info-row-date">{item.period}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
