import React from "react";

import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";

import PostGreCert from "../../images/PostGreSQLCert.jpg";
import MongoDBCert from "../../images/MongoDB_Proof_Of_Completion.jpg";
import PythonCert from "../../images/Python_Certification.jpg";
import HTMLCSSCert from "../../images/HTMLCSSCert.jpg";
import ReactCert from "../../images/ReactCert.jpg";

import "./Resume.css";

const certifications = [
  {
    name: "PostgreSQL Bootcamp",
    category: "Database",
    url: PostGreCert,
  },
  {
    name: "MongoDB Bootcamp",
    category: "Database",
    url: MongoDBCert,
  },
  {
    name: "Python",
    category: "Programming",
    url: PythonCert,
  },
  {
    name: "HTML & CSS",
    category: "Frontend",
    url: HTMLCSSCert,
  },
  {
    name: "React",
    category: "Frontend",
    url: ReactCert,
  },
];

const Certifications = () => {
  return (
    <article className="resume-certifications-card">
      <div className="resume-certifications-heading">
        <div className="resume-education-icon">
          <VerifiedRoundedIcon />
        </div>

        <div>
          <p className="resume-card-eyebrow">
            CONTINUED LEARNING
          </p>

          <h3>Certifications & Courses</h3>
        </div>
      </div>

      <p className="resume-certifications-intro">
        Additional coursework I've completed while continuing to
        expand my development experience.
      </p>

      <div className="resume-certification-list">
        {certifications.map((certification) => (
          <a
            href={certification.url}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-certification-item"
            key={certification.name}
          >
            <div>
              <span>{certification.category}</span>

              <strong>{certification.name}</strong>
            </div>

            <OpenInNewRoundedIcon />
          </a>
        ))}
      </div>
    </article>
  );
};

export default Certifications;