import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <img
        src="/profile.jpg"
        alt="Pravin Kalyankar"
        className="hero-img"
      />

      <h1>Pravin Kalyankar</h1>
      <h2>DevOps Engineer</h2>

      <p className="hero-desc">
        DevOps Engineer with hands-on experience in CI/CD pipelines, AWS cloud
        infrastructure, Docker, Linux systems, and automation. Currently working
        at VOIS (Vodafone Intelligent Solutions).
      </p>

      <div className="hero-icons">
        <a href="mailto:kalyankarpravin80@gmail.com">📧</a>
        <a href="https://www.linkedin.com/in/pravin-kalyankar/" target="_blank" rel="noreferrer">🔗</a>
        <a href="https://github.com/Pranit003" target="_blank" rel="noreferrer">💻</a>
      </div>

      <div className="hero-buttons">
  <a
    href="/Pravin_Kalyankar_DevOps_Engineer.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="btn primary"
  >
    View Resume
  </a>

  <a
    href="/Pravin_Kalyankar_DevOps_Engineer.pdf"
    download
    className="btn secondary"
  >
    Download Resume
  </a>

  <a href="#about" className="btn outline">
    Learn More
  </a>
</div>


    </section>
  );
}

export default Hero;
