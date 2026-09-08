import React from "react";
import { Link } from "react-router-dom";

import AboutMe from "../../images/WebIntroduction.mp4";
import Thumbnail from "../../images/IntroThumbnail.jpg";

import "./Home.css";

function ProfilePicture() {
  return (
    <div className="home-content-container">
      <div className="hero-card">
        <div className="hero-copy">
          <div className="hero-status">
            <span className="hero-status-dot"></span>
            Software Engineer
          </div>

          <p className="hero-eyebrow">HELLO, MY NAME IS</p>

          <h1 className="hero-name">Aaron Drury</h1>

          <h2 className="hero-title">Founding Software Engineer</h2>

          <p className="hero-description">
            I build production software across the full stack—from React and
            .NET applications to SQL Server architecture, Azure infrastructure,
            CI/CD, financial integrations, and business automation.
          </p>

          <p className="hero-description hero-description-secondary">
            I enjoy taking complex problems from initial design all the way
            through development, deployment, and production support.
          </p>

          <div className="home-button-group">
            <Link to="/projects" className="home-button home-button-primary">
              View My Work
            </Link>

            <Link to="/resume" className="home-button home-button-secondary">
              View Résumé
            </Link>
          </div>

          <div className="hero-tech-list">
            <span>React</span>
            <span>.NET</span>
            <span>SQL Server</span>
            <span>Azure</span>
            <span>CI/CD</span>
          </div>
        </div>

        <div className="hero-media">
          <div className="video-card">
            <div className="video-card-header">
              <div>
                <span className="video-card-eyebrow">INTRODUCTION</span>
                <h3>Meet the developer</h3>
              </div>

              <span className="video-duration-label">VIDEO</span>
            </div>

            <div className="video-wrapper">
              <video
                src={AboutMe}
                controls
                poster={Thumbnail}
                preload="metadata"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="video-card-footer">
              <span className="video-footer-dot"></span>
              A short introduction to who I am and how I approach software.
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span>Explore</span>
        <div className="hero-scroll-line"></div>
      </div>
    </div>
  );
}

export default ProfilePicture;