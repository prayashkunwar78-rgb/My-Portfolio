import { featuredProjects } from "@/app/data/projects";
import ArchitectureDiagram from "./ArchitectureDiagram";
import Button from "./Button";
import Reveal from "./Reveal";
import Tag from "./Tag";

export default function FeaturedProject() {
  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <Reveal>
          <div className="featured-head">
            <div>
              <span className="section-label">01 / Featured Work</span>
              <h2 className="featured-title" id="work-heading">
                {featuredProjects[0].name}
              </h2>
              <p className="featured-oneline">{featuredProjects[0].oneLine}</p>
            </div>
            <div className="featured-actions">
              <Button href={featuredProjects[0].caseStudyHref} icon="arrow-right">
                Read Case Study
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="featured-grid">
          <Reveal>
            <div>
              <h3 className="featured-block-title">Implemented Features</h3>
              <div className="feature-list">
                {featuredProjects[0].features.map((feature) => (
                  <article
                    className="feature-item reveal-stagger"
                    key={feature.title}
                  >
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <ArchitectureDiagram architecture={featuredProjects[0].architecture} />
          </Reveal>
        </div>

        <Reveal>
          <div className="featured-details featured-details--spaced">
            <div>
              <h3 className="featured-block-title">Technology Stack</h3>
              <div className="tag-list">
                {featuredProjects[0].techStack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </div>
            <div>
              <h3 className="featured-block-title">My Contributions</h3>
              <ul className="bullet-list">
                {featuredProjects[0].contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
