import { skillGroups } from "@/app/data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";
import Tag from "./Tag";

export default function Skills() {
  return (
    <Section
      id="skills"
      label="03 / Skills"
      title="Technical Skills"
      intro="Technologies and services used across the frontend, backend, database, and deployment workflow."
    >
      <Reveal>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article
              className="skill-group reveal-stagger"
              key={group.category}
            >
              <div className="skill-group-head">
                <h3 className="skill-group-title">{group.category}</h3>
                <span className="skill-group-count">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="tag-list">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
