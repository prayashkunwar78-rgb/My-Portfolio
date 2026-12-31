import { featuredProjects } from "@/app/data/projects";
import ArchitectureDiagram from "./ArchitectureDiagram";
import Button from "./Button";
import Reveal from "./Reveal";
import Tag from "./Tag";

export default function FeaturedProject() {
  const project = featuredProjects[0];

  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <Reveal className="section-header">
          <span
            className="section-label reveal-stagger"
            style={{ "--stagger-index": 0 }}
          >
            01 / Featured Work
          </span>
          <h2
            className="section-title reveal-stagger"
            id="work-heading"
            style={{ "--stagger-index": 1 }}
          >
            Featured Projects
          </h2>
          <p
            className="section-intro reveal-stagger"
            style={{ "--stagger-index": 2 }}
          >
            Selected work from my Web Development Internship at Shreeja Digital
            Agency.
          </p>
        </Reveal>

        <Reveal className="project-card">
          <div className="project-card-head">
            <div className="project-card-main">
              <span className="project-category">{project.category}</span>
              <h3 className="featured-title">{project.name}</h3>
              <p className="featured-oneline">{project.oneLine}</p>
              <div className="project-meta">
                <span>{project.context}</span>
                <span className="project-meta-divider" aria-hidden="true" />
                <span className="mono">{project.period}</span>
              </div>
            </div>
            <div className="featured-actions">
              <Button href={project.caseStudyHref} icon="arrow-right">
                Read Case Study
              </Button>
              <p className="project-access">{project.access}</p>
            </div>
          </div>

          <div className="featured-grid">
            <div>
              <h4 className="featured-block-title">Implemented Features</h4>
              <div className="feature-list">
                {project.features.map((feature, index) => (
                  <article
                    className="feature-item reveal-stagger"
                    key={feature.title}
                    style={{ "--stagger-index": index + 1 }}
                  >
                    <span className="feature-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h5>{feature.title}</h5>
                    <p>{feature.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h4 className="featured-block-title">System Architecture</h4>
              <ArchitectureDiagram architecture={project.architecture} />
            </div>
          </div>

          <div className="featured-details featured-details--spaced">
            <div>
              <h4 className="featured-block-title">Technology Stack</h4>
              <div className="tag-list">
                {project.techStack.map((tech, index) => (
                  <span
                    className="reveal-stagger"
                    key={tech}
                    style={{ "--stagger-index": Math.min(index, 10) + 1 }}
                  >
                    <Tag>{tech}</Tag>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="featured-block-title">My Contributions</h4>
              <ul className="bullet-list">
                {project.contributions.map((item, index) => (
                  <li
                    className="reveal-stagger"
                    key={item}
                    style={{ "--stagger-index": index + 1 }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
