import "./Education.css";

function Education() {
  return (
    <section className="education" id="education">
      <div className="container">

        <h4>My Education</h4>
        <h2>Education</h2>

        {/* B.Tech */}
        <div className="education-card">
          <h3>Bachelor of Technology (Computer Engineering)</h3>
          <h4>Sandip University, Nashik</h4>
          <span>2022 - 2026  </span>

          <p>
              Bachelor of Technology in Computer Engineering,
            focusing on Java Full Stack Development, Artificial Intelligence,
            Web Development, Database Management, and Software Engineering.
          </p>
        </div>

        {/* Diploma */}
        <div className="education-card">
          <h3>Diploma in Computer Engineering</h3>
          <h4>Santosh N. Darade Polytechnic, Yeola</h4>
          <span>MSBTE | 2023 – 2026</span>

          <p>
            Studied Java, Python, React, Database Management,
            Web Development, Software Engineering,
            Data Structures, and Artificial Intelligence.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Education;