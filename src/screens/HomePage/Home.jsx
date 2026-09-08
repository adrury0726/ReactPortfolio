import React, { useContext } from "react";
import { Link } from "react-router-dom";

import Typewriter from "./Typewriter";
import ProfilePicture from "./ProfilePicture";
import QuoteAgreement from "./QuoteAgreement";

import { ThemeContext } from "./BackgroundThemes/ThemeContext";

import "./Home.css";

function Home() {
  const { theme } = useContext(ThemeContext);

  const quoteText =
    "OUR DREAMS MAY SEEM IMPOSSIBLE, BUT OUR CREATIVITY CAN TURN THEM INTO REALITY";

  const quoteAuthor = "— MALALA YOUSAFZAI";

  const combinedQuote = `${quoteText}\n${quoteAuthor}`;

  return (
    <div className={`home-page home-page--${theme}`}>
      {/* HERO */}
      <section className="home-section home-hero-section">
        <ProfilePicture />
      </section>

      {/* SPECIALTIES */}
      <section className="home-section specialties-section">
        <div className="home-content-container">
          <p className="home-section-label">WHAT I WORK WITH</p>

          <div className="specialties-grid">
            <div className="specialty-card">
              <span className="specialty-number">01</span>
              <h3>Full-Stack</h3>
              <p>
                React, JavaScript, C#, .NET, APIs, and complete production
                applications.
              </p>
            </div>

            <div className="specialty-card">
              <span className="specialty-number">02</span>
              <h3>Data & Architecture</h3>
              <p>
                SQL Server, database design, business logic, integrations, and
                scalable system architecture.
              </p>
            </div>

            <div className="specialty-card">
              <span className="specialty-number">03</span>
              <h3>Cloud & DevOps</h3>
              <p>
                Microsoft Azure, IIS, CI/CD, GitHub Actions, infrastructure,
                automation, and deployment.
              </p>
            </div>

            <div className="specialty-card">
              <span className="specialty-number">04</span>
              <h3>FinTech</h3>
              <p>
                Credit decisioning, financial integrations, payment systems,
                workflow automation, and production support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PERSONALITY / QUOTE */}
      <section className="home-section quote-section">
        <div className="home-content-container">
          <div className="quote-card">
            <div className="quote-heading">
              <p className="home-section-label">A LITTLE PERSONALITY</p>

              <h2>
                Good software needs logic.
                <br />
                Great software also needs creativity.
              </h2>

              <p className="quote-intro">
                I originally added this interaction to the site because I wanted
                my portfolio to feel like something I actually built—not just a
                digital résumé.
              </p>
            </div>

            <div className="typewriter-container">
              <Typewriter
                text={combinedQuote}
                speed={40}
                pauseDuration={3000}
              />
            </div>

            <QuoteAgreement />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-section home-cta-section">
        <div className="home-content-container">
          <div className="home-cta-card">
            <p className="home-section-label">SEE THE WORK</p>

            <h2>Want to see what I've built?</h2>

            <p>
              Explore some of the applications, systems, experiments, and
              projects I've worked on.
            </p>

            <div className="home-button-group home-button-group--center">
              <Link to="/projects" className="home-button home-button-primary">
                Explore My Projects
              </Link>

              <Link to="/about" className="home-button home-button-secondary">
                More About Me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;