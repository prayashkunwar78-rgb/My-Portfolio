const projects = [
  {
    title: "Student Authentication API",
    description:
      "Backend authentication system using Node.js, Express.js, MongoDB and JWT.",
    tech: "Node.js | Express | MongoDB",
    github: "#",
  },
  {
    title: "Blog Website",
    description:
      "A responsive blog website where users can create, update and delete blogs.",
    tech: "React | Node.js | MongoDB",
    github: "#",
  },
  {
    title: "Personal Portfolio",
    description:
      "My personal portfolio built using Next.js and CSS.",
    tech: "Next.js | CSS",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">

      <h2 className="section-title">My Projects</h2>

      <div className="project-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span>{project.tech}</span>

            <a href={project.github}>
              <button className="btn">
                GitHub
              </button>
            </a>

          </div>

        ))}

      </div>

    </section>
  );
}