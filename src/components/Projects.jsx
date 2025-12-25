import "./Projects.css";

const projects = [
  {
    title: "VBIT Run & Build – Enterprise DevOps Platform",
    period: "VOIS | Aug 2023 – Present",
    description:
      "Enterprise DevOps platform supporting CI/CD automation and cloud operations for internal applications.",
    points: [
      "Designed and maintained Jenkins CI/CD pipelines for automated build and deployment.",
      "Managed Linux-based servers and deployment environments.",
      "Built and maintained Docker images for containerized applications.",
      "Deployed and operated applications on AWS EC2 with IAM-based access control.",
      "Automated operational tasks using Shell scripting.",
      "Assisted in infrastructure provisioning using Terraform (IaC).",
      "Monitored deployments and cloud resources to ensure stability and availability."
    ],
    tech: ["Jenkins", "AWS", "Docker", "Linux", "Shell", "Terraform"]
  },
  {
    title: "CI/CD Pipeline Automation using Jenkins",
    period: "Personal Project",
    description:
      "Automated CI/CD pipeline to streamline application build, test, and deployment.",
    points: [
      "Integrated GitHub with Jenkins for automatic pipeline triggers.",
      "Implemented build and deployment stages using Jenkins pipelines.",
      "Deployed applications to AWS EC2 instances.",
      "Improved deployment reliability and reduced manual effort."
    ],
    tech: ["Jenkins", "GitHub", "AWS EC2", "CI/CD"]
  },
  {
    title: "Dockerized Application Deployment",
    period: "Hands-on Project",
    description:
      "Containerized applications to ensure consistency across environments.",
    points: [
      "Created Dockerfiles using single-stage and multi-stage builds.",
      "Built and optimized Docker images.",
      "Pushed images to Docker Hub and AWS ECR.",
      "Ran and managed containers on AWS EC2."
    ],
    tech: ["Docker", "Docker Hub", "AWS ECR", "EC2"]
  },
  {
    title: "Infrastructure Automation with Terraform",
    period: "Hands-on Project",
    description:
      "Automated AWS infrastructure provisioning using Infrastructure as Code.",
    points: [
      "Provisioned AWS EC2 instances using Terraform.",
      "Managed IAM roles and basic networking resources.",
      "Ensured repeatable and consistent infrastructure setups."
    ],
    tech: ["Terraform", "AWS", "IaC"]
  },
  {
    title: "Personal DevOps Portfolio Website",
    period: "Self Project",
    description:
      "Built and deployed a professional DevOps portfolio website.",
    points: [
      "Designed responsive UI using React and CSS.",
      "Structured content to align with ATS-friendly resumes.",
      "Hosted the website using GitHub Pages.",
      "Continuously improving UI/UX and performance."
    ],
    tech: ["React", "CSS", "GitHub Pages", "SEO"]
  }
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <h2 className="section-title">Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <span className="project-period">{project.period}</span>
            <p className="project-desc">{project.description}</p>

            <ul>
              {project.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            <div className="tech-stack">
              {project.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
