import "./Skills.css";

const skillCategories = [
  {
    title: "Cloud & Platforms",
    skills: [
      { name: "AWS (EC2, S3, IAM, VPC)", level: 80 },
      { name: "GitHub Pages", level: 75 }
    ]
  },
  {
    title: "CI / CD",
    skills: [
      { name: "Jenkins", level: 85 },
      { name: "Git & GitHub", level: 90 }
    ]
  },
  {
    title: "Containers & Orchestration",
    skills: [
      { name: "Docker", level: 85 },
      { name: "Docker Compose", level: 75 },
      { name: "Kubernetes (Basics)", level: 60 }
    ]
  },
  {
    title: "Infrastructure as Code",
    skills: [
      { name: "Terraform", level: 65 }
    ]
  },
  {
    title: "Operating Systems & Scripting",
    skills: [
      { name: "Linux Administration", level: 85 },
      { name: "Shell Scripting", level: 80 }
    ]
  },
  {
    title: "Monitoring & DevOps Practices",
    skills: [
      { name: "CI/CD Best Practices", level: 85 },
      { name: "Deployment Automation", level: 80 }
    ]
  }
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <h2 className="section-title">Technical Skills</h2>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div className="skill-card" key={index}>
            <h3>{category.title}</h3>

            {category.skills.map((skill, i) => (
              <div className="skill-item" key={i}>
                <div className="skill-header">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>

                <div className="skill-bar">
                  <div
                    className="skill-fill"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
