import React from "react";
import "./Experience.css";

const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <h2 className="section-title">Work Experience</h2>

      <div className="experience-container">

        {/* ===== VOIS EXPERIENCE ===== */}
        <div className="experience-card">
          <div className="experience-header">
            <h3>DevOps Engineer</h3>
            <span className="experience-date">Aug 2023 – Present</span>
          </div>

          <p className="company-name">
            VOIS (Vodafone Intelligent Solutions)
          </p>

          <p className="location">
            📍 Pune, Maharashtra, India
          </p>

          <ul>
            <li>
              Working on an internal enterprise DevOps platform supporting CI/CD automation and cloud operations.
            </li>
            <li>
              Designed, implemented, and maintained Jenkins CI/CD pipelines for automated build and deployment workflows.
            </li>
            <li>
              Managed Linux-based servers and deployment environments for application delivery.
            </li>
            <li>
              Built and maintained Docker images for containerized application deployments.
            </li>
            <li>
              Deployed and operated applications on AWS EC2, managing access using IAM roles and policies.
            </li>
            <li>
              Automated deployment and operational tasks using Shell scripting.
            </li>
            <li>
              Assisted in provisioning cloud infrastructure using Terraform (IaC).
            </li>
            <li>
              Monitored deployments and cloud resources to ensure system stability and availability.
            </li>
          </ul>
        </div>

        {/* ===== INTERNSHIP EXPERIENCE ===== */}
        <div className="experience-card">
          <div className="experience-header">
            <h3>DevOps / Cloud Intern</h3>
            <span className="experience-date">Aug 2021 – Mar 2022</span>
          </div>

          <p className="company-name">
            Internship
          </p>

          <p className="location">
            📍 Pune, Maharashtra, India
          </p>

          <ul>
            <li>
              Gained hands-on experience with Linux system administration, including user management and process handling.
            </li>
            <li>
              Learned cloud computing fundamentals and worked with AWS services such as EC2 and S3.
            </li>
            <li>
              Practiced Docker fundamentals including image creation and container management.
            </li>
            <li>
              Assisted in automating simple operational tasks using Shell scripting.
            </li>
            <li>
              Understood CI/CD concepts and observed pipeline-based deployment workflows.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Experience;
