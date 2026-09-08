import React from "react";

import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";

import "./Resume.css";

const Education = () => {
  return (
    <article className="resume-education-card">
      <div className="resume-education-icon">
        <SchoolRoundedIcon />
      </div>

      <p className="resume-card-eyebrow">
        BACHELOR'S DEGREE
      </p>

      <h3>
        Bachelor of Science
        <br />
        in Computer Science
      </h3>

      <div className="resume-education-details">
        <div>
          <span>Institution</span>
          <strong>Colorado Technical University</strong>
        </div>

        <div>
          <span>Location</span>
          <strong>Colorado Springs, CO</strong>
        </div>

        <div>
          <span>Attendance</span>
          <strong>September 2018 – May 2021</strong>
        </div>

        <div>
          <span>GPA</span>
          <strong>3.6</strong>
        </div>
      </div>
    </article>
  );
};

export default Education;