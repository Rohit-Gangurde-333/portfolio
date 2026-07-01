import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <div className="about-left">

          <h4>About Me</h4>

          <h2>
            Passionate <span>Java Full Stack Developer</span>
          </h2>

          <p>
            Hello! I'm <strong>Rohit Rajendra Gangurde</strong>, a Java Full
            Stack Developer passionate about building modern web applications
            and AI-powered solutions.

            I enjoy working with Java, Spring Boot, React, Python, Flask,
            MySQL, REST APIs and AI technologies to solve real-world problems.
          </p>

          <a href="/resume.pdf" className="about-btn">
            Download Resume
          </a>

        </div>

        <div className="about-right">

          <div className="card">
            <h3>Experience</h3>
            <p>Apprentice</p>
            <span>WNS Global Services Pvt. Ltd.</span>
          </div>

          <div className="card">
            <h3>Education</h3>
            <p>Diploma in Computer Engineering</p>
            <span>MSBTE</span>
          </div>

          <div className="card">
            <h3>Location</h3>
            <p>Pune, Maharashtra</p>
            <span>India</span>
          </div>

          <div className="card">
            <h3>Email</h3>
            <p>rohitgangurde0303@email.com</p>
            <span>Available for work</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;