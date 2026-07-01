import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "ZenMind - AI Meditation Coach",
      description:
        "AI-powered meditation coach with emotion detection, posture detection and guided meditation.",
      tech: "React • Flask • TensorFlow • OpenCV",
    },
    {
      title: "SmartOCR AI",
      description:
        "OCR application for bill and receipt data extraction using AI and Flask.",
      tech: "Python • Flask • Tesseract • SQLite",
    },
    {
      title: "Hall Ticket Generator",
      description:
        "Online hall ticket generation system with QR Code and PDF download.",
      tech: "React • Java • MySQL",
    },
    {
      title: "CampusBot",
      description:
        "College chatbot to help students with notices, notes and FAQs.",
      tech: "React • Flask • AI",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="container">

        <h4>My Work</h4>

        <h2>Featured Projects</h2>

        <p className="subtitle">
          Some of my recent projects built with Java, React, Python and AI.
        </p>

        <div className="project-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-image">
                Project Image
              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <span>{project.tech}</span>

                <div className="buttons">

                  <a href="#" className="github-btn">
                    GitHub
                  </a>

                  <a href="#" className="demo-btn">
                    Live Demo
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;