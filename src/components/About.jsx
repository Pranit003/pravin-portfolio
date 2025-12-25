import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <h2 className="section-title">About Me</h2>

      <div className="about-container">
        {/* LEFT CONTENT */}
        <div className="about-text">
          <p>
            I am a <strong>DevOps Engineer</strong> with strong hands-on experience
            in CI/CD automation, containerization, cloud infrastructure, and Linux
            system administration. I focus on building reliable, scalable, and
            automated deployment pipelines.
          </p>

          <p>
            Currently working at <strong>VOIS (Vodafone Intelligent Solutions)</strong>,
            I contribute to enterprise DevOps platforms supporting application
            build, deployment, monitoring, and cloud operations using modern
            DevOps practices.
          </p>

          <p>
            My work involves Jenkins-based CI/CD pipelines, Docker containerization,
            AWS EC2 deployments, IAM access control, shell scripting automation,
            and infrastructure provisioning using Terraform.
          </p>
        </div>

        {/* RIGHT STATS */}
        <div className="about-stats">
          <div className="stat-card">
            <h3>2+</h3>
            <p>Years Experience</p>
          </div>

          <div className="stat-card">
            <h3>10+</h3>
            <p>DevOps Projects</p>
          </div>

          <div className="stat-card">
            <h3>15+</h3>
            <p>Tools & Technologies</p>
          </div>

          <div className="stat-card">
            <h3>VOIS</h3>
            <p>Enterprise Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
