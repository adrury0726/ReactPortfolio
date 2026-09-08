import React, { useContext } from "react";

import TechnicalExpertise from "./TechnicalExpertise";
import ProfessionalExperience from "./ProfessionalExperience";
import EducationAndCertifications from "./EducationAndCertifications";

import { ThemeContext } from "../HomePage/BackgroundThemes/ThemeContext";

import "./Resume.css";

const Resume = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`resume-page resume-page--${theme}`}>
      {/* HERO */}
      <section className="resume-section resume-hero-section">
        <div className="resume-container">
          <div className="resume-hero">
            <div className="resume-hero-copy">
              <p className="resume-eyebrow">PROFESSIONAL RESUME</p>

              <h1>
                Aaron
                <br />
                Drury.
              </h1>

              <p className="resume-hero-title">
                Founding Software Engineer
              </p>

              <p className="resume-hero-description">
                Full-stack software engineer with experience building
                production financial applications, cloud infrastructure,
                database architecture, automated decisioning systems,
                financial integrations, and CI/CD from the ground up.
              </p>
            </div>

            <div className="resume-hero-summary">
              <div className="resume-summary-item">
                <span className="resume-summary-label">FOCUS</span>

                <strong>Full-Stack Engineering</strong>

                <p>
                  Production applications spanning frontend, backend,
                  databases, APIs, infrastructure, and deployment.
                </p>
              </div>

              <div className="resume-summary-item">
                <span className="resume-summary-label">SPECIALTY</span>

                <strong>FinTech & Automation</strong>

                <p>
                  Credit decisioning, financial workflows, banking
                  automation, integrations, and business systems.
                </p>
              </div>

              <div className="resume-summary-item">
                <span className="resume-summary-label">ENVIRONMENT</span>

                <strong>Microsoft & Azure</strong>

                <p>
                  C#, .NET, SQL Server, Azure, IIS, GitHub Actions,
                  PowerShell, and Windows infrastructure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL EXPERTISE */}
      <section className="resume-section">
        <div className="resume-container">
          <div className="resume-section-heading">
            <p className="resume-eyebrow">TECHNICAL EXPERTISE</p>

            <h2>Tools I use to build production systems.</h2>

            <p>
              My experience spans application development, databases,
              cloud infrastructure, DevOps, financial systems, and
              third-party integrations.
            </p>
          </div>

          <TechnicalExpertise />
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="resume-section">
        <div className="resume-container">
          <div className="resume-section-heading">
            <p className="resume-eyebrow">EXPERIENCE</p>

            <h2>Professional experience.</h2>

            <p>
              Roles and projects that have shaped my experience as a
              full-stack engineer.
            </p>
          </div>

          <ProfessionalExperience />
        </div>
      </section>

      {/* EDUCATION */}
      <section className="resume-section resume-education-section">
        <div className="resume-container">
          <div className="resume-section-heading">
            <p className="resume-eyebrow">EDUCATION & CONTINUED LEARNING</p>

            <h2>Always learning.</h2>

            <p>
              My formal computer-science education gave me the foundation.
              Continued learning has helped me keep expanding it.
            </p>
          </div>

          <EducationAndCertifications />
        </div>
      </section>
    </div>
  );
};

export default Resume;