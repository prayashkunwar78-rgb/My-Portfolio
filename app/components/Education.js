import { education } from "@/app/data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" label="05 / Background" title="Education">
      <Reveal>
        <div className="row-list">
          {education.map((item, index) => (
            <div
              className="info-row reveal-stagger"
              key={item.title}
              style={{ "--stagger-index": index + 1 }}
            >
              <div>
                <h3 className="info-row-title">{item.title}</h3>
                <p className="info-row-meta">{item.details}</p>
              </div>
              {item.status ? (
                <p className="info-row-date">{item.status}</p>
              ) : null}
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
