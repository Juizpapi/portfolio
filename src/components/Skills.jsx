import "../css/skills.css";

function Skills({ id }) {
  const skills = [
    "HTML",
    "CSS",
    "Tailwind CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "NextAuth.js",
    "Progressive Web App (PWA)",
    "Git & GitHub"
  ];

  return (
    <section className="skills" id={id}>
      <h2>My Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div 
            className="skill-card" 
            key={index}
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;