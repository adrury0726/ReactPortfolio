import React, { useContext } from "react";
import { Link } from "react-router-dom";

import CodingLanguages from "./CodingLanguages";
import Hobbies from "./Hobbies";
import Experiences from "./Experiences";
import JobsGoodFor from "./JobsIdBeGoodFor";
import StarRating from "./StarRating";

import { ThemeContext } from "../HomePage/BackgroundThemes/ThemeContext";

import "./About.css";

const About = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`about-page about-page--${theme}`}>
      {/* =====================================================
          HERO
         ===================================================== */}
      <section className="about-section about-hero-section">
        <div className="about-container">
          <div className="about-hero-card">
            <div className="about-hero-copy">
              <p className="about-eyebrow">MORE THAN THE CODE</p>

              <h1>Get to know me.</h1>

              <p className="about-hero-lead">
                I'm a software engineer who enjoys taking complicated problems,
                figuring out how all the pieces fit together, and turning them
                into software that actually makes people's jobs easier.
              </p>

              <p className="about-hero-description">
                My experience has grown well beyond writing application code.
                I've worked across frontend development, backend systems,
                databases, cloud infrastructure, DevOps, integrations,
                automation, and production support.
              </p>

              <p className="about-hero-description">
                What I enjoy most is being able to look at the entire problem
                rather than only one layer of it.
              </p>

              <div className="about-button-group">
                <Link
                  to="/projects"
                  className="about-button about-button-primary"
                >
                  View My Projects
                </Link>

                <Link
                  to="/resume"
                  className="about-button about-button-secondary"
                >
                  View Résumé
                </Link>
              </div>
            </div>

            <div className="about-hero-stats">
              <div className="about-stat-card">
                <span className="about-stat-number">Full</span>
                <span className="about-stat-label">Stack Development</span>

                <p>
                  From interfaces and APIs to databases and production
                  infrastructure.
                </p>
              </div>

              <div className="about-stat-card">
                <span className="about-stat-number">0 → 1</span>
                <span className="about-stat-label">Startup Experience</span>

                <p>
                  Helping build technology, infrastructure, and processes from
                  the ground up.
                </p>
              </div>

              <div className="about-stat-card">
                <span className="about-stat-number">End-to-End</span>
                <span className="about-stat-label">Ownership</span>

                <p>
                  Architecture, development, deployment, troubleshooting, and
                  production support.
                </p>
              </div>

              <div className="about-stat-card">
                <span className="about-stat-number">Always</span>
                <span className="about-stat-label">Learning</span>

                <p>
                  Experimenting with new tools, languages, patterns, and ways
                  to build better software.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          HOW I THINK
         ===================================================== */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-section-heading">
            <p className="about-eyebrow">HOW I APPROACH SOFTWARE</p>

            <h2>I like understanding the whole system.</h2>

            <p>
              The part of software engineering that keeps me interested is that
              there is almost always something deeper to understand.
            </p>
          </div>

          <div className="about-values-grid">
            <article className="about-value-card">
              <span className="about-card-number">01</span>

              <h3>Understand the problem first</h3>

              <p>
                Before reaching for code, I want to understand why something
                exists, who uses it, and what problem we're actually trying to
                solve.
              </p>
            </article>

            <article className="about-value-card">
              <span className="about-card-number">02</span>

              <h3>Think beyond one layer</h3>

              <p>
                A frontend problem may actually begin in the database. A slow
                API may really be an infrastructure problem. I enjoy following
                an issue through the entire stack.
              </p>
            </article>

            <article className="about-value-card">
              <span className="about-card-number">03</span>

              <h3>Build for the real world</h3>

              <p>
                Production software needs more than a happy path. I care about
                maintainability, auditability, failure handling, performance,
                deployment, and support.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================
          TECHNOLOGY
         ===================================================== */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-section-heading">
            <p className="about-eyebrow">TECHNICAL TOOLKIT</p>

            <h2>Technologies I've worked with.</h2>

            <p>
              My strongest experience is in full-stack web development,
              Microsoft technologies, SQL Server, Azure, and production
              financial systems—but I enjoy learning outside that stack too.
            </p>
          </div>

          <CodingLanguages />
        </div>
      </section>

      {/* =====================================================
          PROFESSIONAL EXPERIENCE
         ===================================================== */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-section-heading">
            <p className="about-eyebrow">PROFESSIONAL JOURNEY</p>

            <h2>Experience that shaped how I build.</h2>

            <p>
              I've had the opportunity to work on both established production
              systems and technology built completely from scratch.
            </p>
          </div>

          <Experiences />
        </div>
      </section>

      {/* =====================================================
          ROLE FIT
         ===================================================== */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-section-heading">
            <p className="about-eyebrow">WHERE I FIT</p>

            <h2>Roles that align with my experience.</h2>

            <p>
              My experience crosses several traditional engineering boundaries,
              so there are a few different roles where my background can be a
              strong match.
            </p>
          </div>

          <JobsGoodFor />
        </div>
      </section>

      {/* =====================================================
          PERSONAL SIDE
         ===================================================== */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-section-heading">
            <p className="about-eyebrow">AWAY FROM THE KEYBOARD</p>

            <h2>There's more to life than software.</h2>

            <p>
              Coding is genuinely one of my hobbies, but eventually even I have
              to step away from Visual Studio.
            </p>
          </div>

          <Hobbies />
        </div>
      </section>

      {/* =====================================================
          THEME RATING
         ===================================================== */}
      <section className="about-section about-rating-section">
        <div className="about-container">
          <StarRating />
        </div>
      </section>
    </div>
  );
};

export default About;