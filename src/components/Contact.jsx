import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">

        <h4>Get In Touch</h4>
        <h2>Contact Me</h2>

        <div className="contact-container">

          <div className="contact-info">

            <div className="info-card">
              <h3>📧 Email</h3>
              <p>rohitgangurde0303@gmail.com</p>
            </div>

            <div className="info-card">
              <h3>📱 Phone</h3>
              <p>+91 9096298772</p>
            </div>

            <div className="info-card">
              <h3>📍 Location</h3>
              <p>Pune, Maharashtra</p>
            </div>

            <div className="info-card">
              <h3>💻 GitHub</h3>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noreferrer"
              >
                github.com/yourusername
              </a>
            </div>

            <div className="info-card">
              <h3>💼 LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/rohit-gangurde-112062373/"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/yourusername
              </a>
            </div>

          </div>

          <form className="contact-form">

            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Your Email" />

            <input type="text" placeholder="Subject" />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;