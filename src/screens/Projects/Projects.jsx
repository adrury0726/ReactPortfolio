import React, { useContext } from "react";

import ProjectCard from "./ProjectCard";
import TypingText from "./TypingText";

import { ThemeContext } from "../HomePage/BackgroundThemes/ThemeContext";

import "./Projects.css";

const stellifyMessage = `
  <span class="project-confidential-note">
    This project was developed for a production environment at Stellify Capital.
    Source code and proprietary implementation details cannot be shared publicly.
  </span>
`;

const pawneeMessage = `
  <span class="project-confidential-note">
    This project was developed for a production environment at Pawnee Leasing
    Corporation. Source code and proprietary implementation details cannot be
    shared publicly.
  </span>
`;

const professionalProjects = [
  {
    title: "Document Management & Version History System",
    company: "Stellify Capital",
    category: "Production System",
    featured: true,
    tags: ["C#", "SQL Server", "JavaScript", "DocuSign", "Document Management"],
    summary:
      "A production document-management system supporting version history, restoration, broker access, and integrated electronic-signature workflows.",
    description: `
      <p>
        Designed and developed a document management and version-control system
        supporting the financial documents and contracts used throughout Stellify
        Capital's application lifecycle.
      </p>

      <p>
        Internal users can upload and manage documents while the system maintains
        a complete version history of changes. I developed functionality allowing
        users to view previous document versions, restore deleted documents, and
        roll documents back to earlier versions directly from the application.
      </p>

      <p>
        I also developed broker-facing functionality used to make applicable
        documents available based on application criteria. Brokers can view
        generated contract information, download documents, and initiate electronic
        signature workflows through the application's DocuSign integration.
      </p>

      ${stellifyMessage}
    `,
  },

  {
    title: "Credit Scoring & Underwriting Decision System",
    company: "Stellify Capital",
    category: "Decisioning Engine",
    featured: true,
    tags: ["SQL Server", "C#", "Equifax", "PayNet", "FinTech"],
    summary:
      "A configurable underwriting engine that evaluates credit and application data against dynamic scoring rules.",
    description: `
      <p>
        Designed and developed a configurable credit-scoring infrastructure used
        by Stellify Capital's credit analysts to evaluate equipment-financing
        applications.
      </p>

      <p>
        I helped establish Stellify's Equifax and PayNet integrations and developed
        systems that bring consumer and commercial credit information directly into
        the financial platform.
      </p>

      <p>
        I then built a scoring engine that evaluates configurable underwriting
        variables such as guarantor credit information, business criteria, and
        application characteristics.
      </p>

      <p>
        The engine assigns points based on configured conditions and produces
        scoring results analysts can use when determining whether an application
        should be approved, declined, or approved with modified terms.
      </p>

      <p>
        Applications can be evaluated automatically during submission and
        reevaluated throughout underwriting, reducing manual report analysis while
        creating a more consistent decisioning framework.
      </p>

      ${stellifyMessage}
    `,
  },

  {
    title: "Automated ACH/NACHA & Wire Disbursement System",
    company: "Stellify Capital",
    category: "Financial Automation",
    featured: true,
    tags: ["SQL Server", "NACHA", "Wells Fargo", "BMO", "Automation"],
    summary:
      "An automated banking-file pipeline that replaced a heavily manual ACH and wire disbursement process.",
    description: `
      <p>
        Designed and developed an automated financial-disbursement system that
        dramatically reduced the manual work required by Stellify Capital's
        accounting team to process ACH and wire transactions.
      </p>

      <p>
        Previously, accounting personnel manually gathered transaction information,
        prepared spreadsheets and banking files, and formatted data required for
        bank submission.
      </p>

      <p>
        I automated this process with SQL-driven workflows that identify eligible
        transactions, collect required financial data, and generate bank-compliant
        ACH/NACHA and wire-payment files.
      </p>

      <p>
        I initially developed the system around BMO's specifications. When Stellify
        later transitioned its banking operations to Wells Fargo, I adapted the
        system to Wells Fargo's ACH/NACHA and wire requirements while preserving
        the automated workflow.
      </p>

      <p>
        The result replaced a significant manual accounting process with a
        repeatable workflow while reducing processing time and opportunities for
        manual data-entry errors.
      </p>

      ${stellifyMessage}
    `,
  },

  {
    title: "Dynamic Financial Restrictions & Compliance Engine",
    company: "Stellify Capital",
    category: "Rules Engine",
    featured: true,
    tags: ["SQL Server", "C#", "Rules Engine", "FinTech", "Compliance"],
    summary:
      "A configurable restrictions engine that prevents invalid financing structures before they can enter the workflow.",
    description: `
      <p>
        Architected and developed a configurable restrictions engine designed to
        prevent users from creating financing structures that violate Stellify
        Capital's business, funding, or jurisdiction-specific requirements.
      </p>

      <p>
        Equipment-financing requirements can vary based on state, transaction
        characteristics, purchase options, tax treatment, and other criteria.
      </p>

      <p>
        Rather than relying on employees to manually remember every rule, I
        developed a centralized system that evaluates application characteristics
        and dynamically controls which options users are permitted to select.
      </p>

      <p>
        Authorized internal users can maintain and configure restriction rules as
        business requirements evolve, reducing the need to hard-code individual
        rules throughout the application.
      </p>

      ${stellifyMessage}
    `,
  },

  {
    title: "DocuSign Integration & Workflow Automation",
    company: "Stellify Capital",
    category: "API Integration",
    tags: ["DocuSign", "Webhooks", "C#", "JavaScript", "API"],
    summary:
      "An integrated electronic-signature workflow allowing users to generate, send, track, and manage envelopes without leaving the platform.",
    description: `
      <p>
        Took ownership of Stellify Capital's DocuSign integration after the initial
        API and webhook foundation was developed by a third-party software provider.
      </p>

      <p>
        I implemented and customized the integration for Stellify's production
        environment, coordinated API configuration and testing, and helped move the
        integration successfully into production.
      </p>

      <p>
        I developed application-side functionality and interfaces allowing internal
        employees and brokers to manage DocuSign workflows directly within the
        company's financial platform.
      </p>

      <p>
        I also expanded the integration with recipient access codes, additional
        authentication controls, and webhook-driven processing so envelope and
        recipient-status changes automatically update the appropriate information
        within our platform.
      </p>

      ${stellifyMessage}
    `,
  },

  {
    title: "Equifax & PayNet Credit Integrations",
    company: "Stellify Capital",
    category: "API Integration",
    tags: ["Equifax", "PayNet", "C#", "SQL Server", "Credit"],
    summary:
      "Consumer and commercial credit integrations bringing underwriting data directly into the internal financial platform.",
    description: `
      <p>
        Implemented and maintained integrations with Equifax and PayNet to support
        Stellify Capital's consumer and commercial credit-underwriting processes.
      </p>

      <p>
        I configured the required credentials and application connectivity and
        helped integrate credit retrieval directly into the company's financing
        platform.
      </p>

      <p>
        Credit reports and relevant scoring data are retrieved and made available
        within the internal application, allowing credit analysts to access the
        information they need without relying on separate external workflows.
      </p>

      <p>
        These integrations also serve as major data sources for the configurable
        credit-scoring and underwriting systems I developed.
      </p>

      ${stellifyMessage}
    `,
  },

  {
    title: "CI/CD Pipeline & Deployment Infrastructure",
    company: "Stellify Capital",
    category: "DevOps",
    tags: ["GitHub Actions", "Azure", "IIS", "CI/CD", "Windows Server"],
    summary:
      "Automated deployment infrastructure connecting GitHub Actions with Azure-hosted Windows and IIS environments.",
    description: `
      <p>
        Designed and implemented Stellify Capital's CI/CD and source-control
        infrastructure, automating deployment of the financial platform across test
        and production environments.
      </p>

      <p>
        I built GitHub Actions pipelines integrated with Azure-hosted Windows
        virtual machines and IIS web servers.
      </p>

      <p>
        Code changes pushed through the appropriate GitHub branches trigger
        deployment workflows, allowing application updates to be consistently
        deployed without developers manually copying application files.
      </p>

      <p>
        I also established branch strategies and repository protections governing
        how code moves through the development lifecycle, including protected
        production branches, pull requests, and approval requirements.
      </p>

      ${stellifyMessage}
    `,
  },

  {
    title: "Automated Credit Decisioning",
    company: "Pawnee Leasing Corporation",
    category: "Decisioning Engine",
    tags: ["SQL Server", "C#", "JavaScript", "Credit", "Automation"],
    summary:
      "An automated credit-decisioning workflow for identifying exceptionally strong or high-risk financing applications.",
    description: `
      <p>
        Developed an automated credit-decisioning system at Pawnee Leasing
        Corporation that evaluated incoming financing applications and identified
        exceptionally strong or high-risk submissions.
      </p>

      <p>
        The system evaluated application and credit information against predefined
        business criteria and could automatically approve qualifying applications
        or decline applications exceeding established risk thresholds.
      </p>

      <p>
        I developed the SQL Server decisioning logic and supporting application
        functionality using C#, JavaScript, and SQL Server while working directly
        with company leadership to define operational requirements.
      </p>

      <p>
        The project reduced unnecessary manual review and allowed credit analysts to
        focus attention on applications requiring deeper analysis.
      </p>

      ${pawneeMessage}
    `,
  },

  {
    title: "Price Digest API Integration",
    company: "Pawnee Leasing Corporation",
    category: "API Integration",
    tags: ["C#", "SQL Server", "JavaScript", "REST API"],
    summary:
      "A production API integration for retrieving, storing, and presenting equipment-valuation data.",
    description: `
      <p>
        Integrated Price Digest into Pawnee Leasing Corporation's financial platform
        using C# and SQL Server.
      </p>

      <p>
        I developed API request and data-processing functionality, database
        connectivity, error logging, and SQL Server tables used to persist retrieved
        information.
      </p>

      <p>
        I also developed stored procedures used to insert, update, retrieve, and
        display the resulting data and built the corresponding user-facing
        functionality using HTML, CSS, and JavaScript.
      </p>

      ${pawneeMessage}
    `,
  },
];

const personalProjects = [
  {
    title: "Movie Selection API",
    category: "React Application",
    tags: ["React", "REST API", "JavaScript", "CSS"],
    summary:
      "A movie-search application with ratings, saved selections, artwork, and dynamically calculated movie statistics.",
    description: `
      <p>
        Built a React application using the
        <a
          href="https://www.omdbapi.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          OMDb API
        </a>
        that allows users to search for movies, view movie information and artwork,
        assign ratings, and maintain a personal movie list.
      </p>

      <p>
        The application dynamically calculates statistics including average movie
        length, average rating, and the total number of selected movies.
      </p>
    `,
    githubLink: "https://github.com/adrury0726/MoviesAPI/tree/master",
    otherLink: "https://aaronsmovieapi.netlify.app/",
  },

  {
    title: "React Portfolio",
    category: "React Application",
    tags: ["React", "JavaScript", "CSS", "Responsive Design"],
    summary:
      "The portfolio you're currently viewing, built to showcase both production engineering work and frontend experimentation.",
    description: `
      <p>
        Designed and developed the React portfolio you're currently viewing to
        showcase my professional experience, technical skills, production projects,
        and personal software-development work.
      </p>

      <p>
        The site also gives me a place to experiment with interface design,
        animations, multiple background modes, responsive layouts, APIs, and other
        frontend techniques.
      </p>
    `,
    githubLink: "https://github.com/adrury0726/ReactPortfolio/tree/master",
  },

  {
    title: "Python Chat Room",
    category: "Python Application",
    tags: ["Python", "Sockets", "Client / Server"],
    summary:
      "A client/server chat application allowing multiple local users to connect and communicate in real time.",
    description: `
      <p>
        Developed a client/server chat application in Python that allows multiple
        users to connect to a locally hosted server, choose a display name, and
        communicate with other connected users.
      </p>
    `,
    githubLink: "https://github.com/adrury0726/Chat_Room",
  },

  {
    title: "Blackjack Simulation",
    category: "Python Application",
    tags: ["Python", "OOP", "Game Logic"],
    summary:
      "An early Python project implementing blackjack gameplay against a computerized dealer.",
    description: `
      <p>
        Developed a blackjack simulation in Python that implements game logic for
        playing against a computerized dealer.
      </p>

      <p>
        This was an early personal project that helped strengthen my understanding
        of application state, conditional logic, and object-oriented programming.
      </p>
    `,
    githubLink: "https://github.com/adrury0726/Blackjack-Game",
  },
];

const Projects = () => {
  const { theme } = useContext(ThemeContext);

  const featuredProjects = professionalProjects.filter(
    (project) => project.featured
  );

  const additionalProfessionalProjects = professionalProjects.filter(
    (project) => !project.featured
  );

  return (
    <div className={`projects-page projects-page--${theme}`}>
      {/* =====================================================
          HERO
         ===================================================== */}
      <section className="projects-section projects-hero-section">
        <div className="projects-container">
          <div className="projects-hero">
            <p className="projects-eyebrow">SELECTED WORK</p>

            <h1>
              Projects built for
              <br />
              the real world.
            </h1>

            <div className="projects-hero-bottom">
              <p className="projects-hero-description">
                My project experience ranges from personal React and Python
                applications to production financial systems handling credit,
                contracts, banking workflows, deployment infrastructure, and
                business-critical automation.
              </p>

              <div className="projects-typing-line">
                <span className="projects-typing-prefix">I like building</span>

                <TypingText
                  text=" systems that solve actual problems."
                  speed={35}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURED WORK
         ===================================================== */}
      <section className="projects-section">
        <div className="projects-container">
          <div className="projects-section-heading">
            <div>
              <p className="projects-eyebrow">FEATURED ENGINEERING</p>
              <h2>Production systems I've architected and built.</h2>
            </div>

            <p>
              These are a few projects that best demonstrate the kind of
              engineering problems I work on professionally.
            </p>
          </div>

          <div className="featured-project-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                {...project}
                index={index + 1}
                featured
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          ADDITIONAL PROFESSIONAL
         ===================================================== */}
      <section className="projects-section">
        <div className="projects-container">
          <div className="projects-section-heading">
            <div>
              <p className="projects-eyebrow">MORE PROFESSIONAL WORK</p>
              <h2>Integrations, infrastructure, and automation.</h2>
            </div>

            <p>
              Additional production work spanning APIs, DevOps, credit
              decisioning, and financial software.
            </p>
          </div>

          <div className="project-grid">
            {additionalProfessionalProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                {...project}
                index={featuredProjects.length + index + 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          PERSONAL PROJECTS
         ===================================================== */}
      <section className="projects-section projects-personal-section">
        <div className="projects-container">
          <div className="projects-section-heading">
            <div>
              <p className="projects-eyebrow">PERSONAL PROJECTS</p>
              <h2>Things I've built for practice/learning experiences.</h2>
            </div>

            <p>
              Smaller projects give me room to experiment with technologies,
              patterns, interfaces, and ideas outside of production work.
            </p>
          </div>

          <div className="project-grid project-grid--personal">
            {personalProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                {...project}
                index={index + 1}
                personal
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;