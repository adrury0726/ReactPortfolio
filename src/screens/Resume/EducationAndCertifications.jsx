import React from "react";

import Education from "./Education";
import Certifications from "./Certifications";

import "./Resume.css";

const EducationAndCertifications = () => {
  return (
    <div className="resume-education-grid">
      <Education />

      <Certifications />
    </div>
  );
};

export default EducationAndCertifications;