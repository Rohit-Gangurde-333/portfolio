import "./Hero.css";
import hero from "../assets/hero.png";
import resume from "../assets/resume.pdf";
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <p className="hello">👋 Hello, I'm</p>

        <h1>
          Rohit <span>Gangurde</span>
        </h1>

        <h2>Java Full Stack Developer</h2>

        <p className="description">
          Passionate Java Full Stack Developer with knowledge of
          Java, Spring Boot, React, Python, MySQL and AI.
          I love building modern web applications and solving
          real-world problems.
        </p>

        <div className="hero-buttons">

          <button>
    <a href={resume} target="_blank" rel="noopener noreferrer">
        View Resume
    </a>
</button>

         <a href={resume} download="Rohit_Gangurde_Resume.pdf">
    Download Resume
</a>

        </div>

      </div>

      <div className="hero-right">

        <div className="image-box">

          <img src={hero} alt="Rohit" />

        </div>

      </div>

    </section>
  );
}

export default Hero;