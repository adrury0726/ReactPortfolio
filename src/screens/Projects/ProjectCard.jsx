import React, { useState } from "react";

import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";

import "./Projects.css";

const ProjectCard = ({
  title,
  company,
  category,
  summary,
  description,
  tags = [],
  githubLink,
  otherLink,
  index,
  featured = false,
  personal = false,
}) => {
  const [expanded, setExpanded] = useState(false);

  const projectNumber = String(index || 1).padStart(2, "0");

  const hasPublicLink = githubLink || otherLink;

  return (
    <article
      className={[
        "portfolio-project-card",
        featured ? "portfolio-project-card--featured" : "",
        personal ? "portfolio-project-card--personal" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="project-card-top">
        <span className="project-number">
          {projectNumber}
        </span>

        {category && (
          <span className="project-category">
            {category}
          </span>
        )}
      </div>

      <div className="project-card-heading">
        {company && (
          <p className="project-company">
            {company}
          </p>
        )}

        <h3>
          {title}
        </h3>
      </div>

      {summary && (
        <p className="project-summary">
          {summary}
        </p>
      )}

      {tags.length > 0 && (
        <div className="project-tags">
          {tags.map((tag) => (
            <span
              key={tag}
              className="project-tag"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {description && (
        <div
          className={`project-details ${
            expanded ? "project-details--expanded" : ""
          }`}
        >
          <div
            className="project-details-content"
            dangerouslySetInnerHTML={{
              __html: description,
            }}
          />
        </div>
      )}

      <div className="project-card-actions">
        {description && (
          <button
            type="button"
            className="project-details-button"
            onClick={() =>
              setExpanded((current) => !current)
            }
            aria-expanded={expanded}
          >
            <span>
              {expanded
                ? "Close details"
                : "Read case study"}
            </span>

            <ExpandMoreRoundedIcon
              className={`project-expand-icon ${
                expanded
                  ? "project-expand-icon--open"
                  : ""
              }`}
            />
          </button>
        )}

        <div className="project-link-group">
          {otherLink && (
            <a
              className="project-icon-link"
              href={otherLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title}`}
              title="View live project"
            >
              <OpenInNewRoundedIcon />
            </a>
          )}

          {githubLink && (
            <a
              className="project-icon-link"
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} on GitHub`}
              title="View GitHub repository"
            >
              <GitHubIcon />
            </a>
          )}

          {!hasPublicLink && (
            <span
              className="project-private-indicator"
              title="Production source code is private"
            >
              <LockRoundedIcon />

              <span>
                Private production project
              </span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;