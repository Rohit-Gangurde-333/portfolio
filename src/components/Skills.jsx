import "./Skills.css";

function Skills() {
  const skills = [
    "Java",
    "Spring",
    "Spring Boot",
    "React JS",
    "JavaScript",
    "Python",
    "MySQL",
    
  ];

  return (
    <section className="skills" id="skills">
      <div className="container">

        <h4>My Skills</h4>

        <h2>Technical Skills</h2>

        <p className="subtitle">
          Technologies and tools I use to build modern web applications.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;