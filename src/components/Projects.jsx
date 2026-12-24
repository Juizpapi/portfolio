import "../css/projects.css";

function Projects({ id }) {
  const projects = [
    {
      title: "Bloomhaven Online Learning",
      description:
        "A personalized online tutoring platform for ages 3–18 featuring structured programs, program flyers, classroom video highlights, tutor profiles, parent testimonials, and WhatsApp enrollment.",
      tech:
        "Next.js, React, Tailwind CSS, MongoDB",
      demo:
        "https://www.bloomhavenlearning.com/",
      githubText: "Priv Rep"
    },
    {
      title: "Come Again Restaurant",
      description:
        "A full-stack restaurant ordering platform with authentication, online payments, admin management and customer reviews.",
      tech:
        "React, Node.js, Express, MongoDB, Paystack",
      demo:
        "https://come-again.vercel.app/",
      github:
        "https://github.com/Juizpapi/ComeAgain.git"
    },
    {
      title: "AddTech Fabrication Engineering",
      description:
        "A modern company website for a fabrication engineering business featuring services, project showcases, videos, image sliders and contact integration.",
      tech:
        "React, Vite, CSS, Swiper.js",
      demo:
        "https://addtech-fabrication.vercel.app/",
      github:
        "https://github.com/Juizpapi/addtech-fabrication.git"
    },
    {
      title: "LightWatch PWA",
      description:
        "A real-time, community-driven power grid monitor designed to track and visualize power availability across Nigerian states and LGAs.",
      tech:
        "Next.js, React.js, TypeScript, MongoDB, NextAuth.js, Tailwind CSS, PWA",
      demo:
        "https://lightwatch-ng.vercel.app/",
      githubText: "Priv Rep"
    }
  ];

  return (
    <section className="projects" id={id}>
      <h2>My Projects</h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div 
            className="project-card"
            key={index}
          >
            <h3>
              {project.title}
            </h3>

            <p>
              {project.description}
            </p>

            <span>
              {project.tech}
            </span>

            <div className="project-buttons">
              <a 
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </a>

              {project.githubText ? (
                <span 
                  style={{
                    color: "#ffffff",
                    display: "inline-block",
                    marginTop: "4px",
                    padding: "6px 16px",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    borderRadius: "20px",
                    backgroundColor: "transparent",
                    fontSize: "0.875rem",
                    textAlign: "center"
                  }}
                >
                  {project.githubText}
                </span>
              ) : (
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              )}
            </div>

          </div>
        ))}

      </div>

      <div className="projects-fiverr">
        <p>
          Like what you see? Need a website?
        </p>
        <a
          href="https://www.fiverr.com/juizpapi"
          target="_blank"
          rel="noopener noreferrer"
        >
          Hire Me on Fiverr
        </a>
      </div>
    </section>
  );
}

export default Projects;