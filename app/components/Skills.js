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
      intro="Technologies and services used across the Frontend, Backend, Database, and deployment workflow."
    >
      <Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, groupIndex) => (
            <article
              className="skill-group reveal-stagger"
              key={group.category}
              style={{ "--stagger-index": groupIndex + 1 }}
            >
              <div className="skill-group-head">
                <h3 className="skill-group-title">{group.category}</h3>
                <span className="skill-group-count">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="tag-list">
                {group.items.map((item, itemIndex) => (
                  <span
                    className="skill-tag reveal-stagger"
                    key={item}
                    style={{ "--stagger-index": itemIndex + groupIndex + 2 }}
                  >
                    <Tag>{item}</Tag>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
