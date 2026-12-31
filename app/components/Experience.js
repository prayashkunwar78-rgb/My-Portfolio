import { experience } from "@/app/data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";
import Tag from "./Tag";

export default function Experience() {
  return (
    <Section
      id="experience"
      label="02 / Experience"
      title="Experience"
      intro="Internship and structured MERN Stack training at Shreeja Digital Agency."
    >
      <Reveal className="timeline">
        {experience.map((item, index) => (
          <article
            className="timeline-item reveal-stagger"
            key={item.role}
            style={{ "--stagger-index": index + 1 }}
          >
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-head">
              <div>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-org">{item.organization}</p>
              </div>
              <span className="timeline-date">{item.period}</span>
            </div>
            <div className="timeline-body">
              <div className="timeline-type">
                <Tag accent>{item.type}</Tag>
              </div>
              <ul className="bullet-list">
                {item.bullets.map((bullet, bulletIndex) => (
                  <li
                    key={bullet}
                    className="reveal-stagger"
                    style={{ "--stagger-index": bulletIndex + 2 }}
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
