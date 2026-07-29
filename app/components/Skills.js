export default function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Git",
    "GitHub",
    "REST API",
    "Postman"
  ];

  return (

    <section id="skills" className="skills">

      <h2 className="section-title">My Skills</h2>

      <div className="skills-grid">

        {skills.map((skill, index) => (

          <div className="skill-card" key={index}>
            {skill}
          </div>

        ))}

      </div>

    </section>

  );

}