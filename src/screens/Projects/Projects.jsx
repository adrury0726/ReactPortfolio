import React, { useContext } from "react";
import { Container, Grid, Typography } from "@mui/material";
import ProjectCard from "./ProjectCard";
import { ThemeContext } from "../HomePage/BackgroundThemes/ThemeContext";

const Projects = () => {
  const { theme } = useContext(ThemeContext);
  const stellifySpecialMessage =
  "This project was developed for a production environment at Stellify Capital. Source code and proprietary implementation details cannot be shared publicly.";
  const pawneeSpecialMessage =
  "This project was developed for a production environment at Pawnee Leasing Corporation. Source code and proprietary implementation details cannot be shared publicly.";

const messageColor = theme === "dark" ? "#FFD700" : "red";

const stellifyStyledMessage = `
  <span
    style="
      font-style: italic;
      text-decoration: underline;
      color: ${messageColor};
    "
  >
    ${stellifySpecialMessage}
  </span>
`;

const pawneeStyledMessage = `
  <span
    style="
      font-style: italic;
      text-decoration: underline;
      color: ${messageColor};
    "
  >
    ${pawneeSpecialMessage}
  </span>
`;
const movieLinkColor = theme === "light" ? "green" : "aqua";

const movieStyleMsg = `<a href="https://www.omdbapi.com" style="text-decoration: underline; color: ${movieLinkColor};" target="_blank" rel="noopener noreferrer"><strong>OMDb API</strong></a>`;

const projectData = [
  // =========================================================
  // STELLIFY CAPITAL - PROFESSIONAL PROJECTS
  // =========================================================

  {
    title: "Document Management & Version History System",
    description: `
      Designed and developed a document management and version-control system
      supporting the financial documents and contracts used throughout Stellify
      Capital's application lifecycle. Internal users can upload and manage
      documents while the system maintains a complete version history of changes.

      I developed functionality allowing users to view previous document versions,
      restore deleted documents, and roll documents back to earlier versions directly
      from the application. This provides employees with an auditable history while
      protecting against accidental document changes or deletion.

      I also developed the broker-facing functionality used to make applicable
      documents available based on application criteria. Brokers can view generated
      contract information, download documents, and initiate electronic signature
      workflows through the application's DocuSign integration without leaving
      Stellify's platform.

      ${stellifyStyledMessage}
    `,
  },

  {
    title: "DocuSign Integration & Workflow Automation",
    description: `
      Took ownership of Stellify Capital's DocuSign integration after the initial
      API and webhook foundation was developed by a third-party software provider.
      I implemented and customized the integration for Stellify's production
      environment, coordinated API configuration and testing, and helped move the
      integration successfully into production.

      I developed the application-side functionality and user interfaces that allow
      internal employees and brokers to manage DocuSign workflows directly within
      Stellify's financial platform rather than requiring users to work separately
      within DocuSign.

      I also expanded the integration with functionality such as recipient access
      codes and additional authentication controls, and integrated webhook-driven
      processing so envelope and recipient status changes can automatically update
      the appropriate information within our platform.

      The result is an integrated electronic-signature workflow that allows users
      to generate, send, track, and manage financing documents from within the same
      system used to process the application.

      ${stellifyStyledMessage}
    `,
  },

  {
    title: "Credit Scoring & Underwriting Decision System",
    description: `
      Designed and developed a configurable credit scoring infrastructure used by
      Stellify Capital's credit analysts to evaluate equipment financing applications.
      The system combines credit data with internal underwriting criteria to help
      analysts evaluate the risk associated with an application.

      I helped establish Stellify's Equifax and PayNet integrations and developed
      systems that bring consumer and commercial credit information directly into
      our financial platform. This allows analysts to review credit information
      without manually navigating between multiple external systems.

      I then built a scoring engine that evaluates configurable underwriting
      variables such as guarantor credit information and other application and
      business criteria. The system assigns points based on configured conditions
      and produces scoring results that analysts can use when determining whether
      an application should be approved, declined, or approved with modified terms.

      Applications can be evaluated automatically during submission and reevaluated
      during the underwriting process, reducing the amount of manual report analysis
      required by the credit team and providing a more consistent decisioning
      framework.

      ${stellifyStyledMessage}
    `,
  },

  {
    title: "Equifax & PayNet Credit Integrations",
    description: `
      Implemented and maintained integrations with Equifax and PayNet to support
      Stellify Capital's consumer and commercial credit underwriting processes.
      I configured the required credentials and application connectivity and helped
      integrate credit retrieval directly into the company's financing platform.

      Credit reports and relevant scoring data are retrieved and made available
      within the internal application, allowing credit analysts to access the
      information they need without relying on separate external workflows.

      These integrations also serve as major data sources for the credit scoring
      and underwriting systems I developed, allowing retrieved credit information
      to be evaluated automatically against Stellify's configurable risk and
      decisioning criteria.

      ${stellifyStyledMessage}
    `,
  },

  {
    title: "Automated ACH/NACHA & Wire Disbursement System",
    description: `
      Designed and developed an automated financial disbursement system that
      dramatically reduced the manual work required by Stellify Capital's accounting
      team to process ACH and wire transactions.

      Previously, accounting personnel manually gathered transaction information,
      prepared spreadsheet and banking files, and formatted the data required for
      bank submission. I automated this process by developing SQL-driven workflows
      that identify eligible transactions, collect the required financial data, and
      generate bank-compliant ACH/NACHA and wire payment files.

      I initially developed the system around BMO's banking specifications using
      their technical file-format documentation. Automated jobs generate the
      required files and deliver them to the accounting team, leaving them primarily
      responsible for reviewing and submitting the completed banking files.

      When Stellify transitioned its banking operations from BMO to Wells Fargo,
      I adapted the system to Wells Fargo's ACH/NACHA and wire specifications,
      accounting for differences in file structure, validation requirements, and
      banking rules while preserving the automated workflow.

      This replaced a significant manual accounting process with a repeatable,
      automated funding workflow and reduced both processing time and opportunities
      for manual data-entry errors.

      ${stellifyStyledMessage}
    `,
  },

  {
    title: "Dynamic Financial Restrictions & Compliance Engine",
    description: `
      Architected and developed a configurable restrictions engine designed to
      prevent users from creating financing structures that violate Stellify
      Capital's business, funding, or jurisdiction-specific requirements.

      Equipment financing requirements can vary based on factors such as state,
      transaction characteristics, purchase options, tax treatment, and other deal
      criteria. Rather than relying entirely on employees to manually remember and
      validate every applicable rule, I developed a centralized system that evaluates
      an application's characteristics and dynamically controls which options users
      are permitted to select.

      For example, when a particular financing option is not permitted under the
      conditions of a deal, the application can automatically remove or restrict
      that option from the user's available selections. This prevents an invalid
      configuration from being created rather than relying on the issue to be
      discovered later in the process.

      I also designed the system so authorized internal users can maintain and
      configure restriction rules as business requirements evolve, reducing the
      need to hard-code individual rules throughout the application.

      The system adds an automated layer of operational and compliance protection
      while reducing the likelihood of costly human error.

      ${stellifyStyledMessage}
    `,
  },
  {
    title: "CI/CD Pipeline & Deployment Infrastructure",
    description: `
      Designed and implemented Stellify Capital's CI/CD and source-control
      infrastructure, automating the deployment of our financial platform across
      test and production environments.

      I built GitHub Actions pipelines integrated with our Azure-hosted Windows
      virtual machines and IIS web servers. Code changes pushed through the
      appropriate GitHub branches automatically trigger deployment workflows,
      allowing application updates to be consistently deployed to the corresponding
      test or production environment without requiring developers to manually copy
      and deploy application files.

      I also established the GitHub branch strategy and repository protections
      governing how code moves through our development lifecycle. This included
      separating test and production release paths, protecting production branches,
      requiring pull requests and authorized approval before changes can be merged,
      and preventing developers from bypassing the established release process and
      directly deploying unreviewed code to production.

      The resulting deployment process provides the development team with faster
      and more consistent releases while adding safeguards around production
      deployments and reducing the risk of unauthorized or accidental changes
      reaching the live financial platform.

    ${stellifyStyledMessage}
    `,
  },

  // =========================================================
  // PAWNEE LEASING - PROFESSIONAL PROJECTS
  // =========================================================

  {
    title: "Price Digest API Integration",
    description: `
      Integrated Price Digest into Pawnee Leasing Corporation's financial platform
      using C# and SQL Server. I developed API request and data-processing
      functionality, database connectivity, error logging, and SQL Server tables
      used to persist retrieved information.

      I also developed stored procedures used to insert, update, retrieve, and
      display the resulting data and built the corresponding user-facing
      functionality using HTML, CSS, and JavaScript.

      ${pawneeStyledMessage}
    `,
  },

  {
    title: "Automated Credit Decisioning",
    description: `
      Developed an automated credit decisioning system at Pawnee Leasing Corporation
      that evaluated incoming financing applications and identified exceptionally
      strong or high-risk submissions.

      The system evaluated application and credit information against predefined
      business criteria and could automatically approve qualifying applications or
      decline applications that exceeded established risk thresholds.

      I developed the SQL Server decisioning logic and supporting application
      functionality using C#, JavaScript, and SQL Server, while working directly
      with company leadership to define the operational requirements.

      The project introduced a highly automated decisioning workflow that reduced
      unnecessary manual review and allowed credit analysts to focus their attention
      on applications requiring deeper analysis.

      ${pawneeStyledMessage}
    `,
  },

  // =========================================================
  // PERSONAL PROJECTS
  // =========================================================

  {
    title: "Movie Selection API",
    description: `
      Built a React application using the ${movieStyleMsg} that allows users to
      search for movies, view movie information and artwork, assign ratings, and
      maintain a personal movie list.

      The application dynamically calculates statistics including average movie
      length, average rating, and the total number of selected movies. Users can
      add and remove movies while the interface updates the calculated values
      automatically.
    `,
    githubLink: "https://github.com/adrury0726/MoviesAPI/tree/master",
    otherLink: "https://aaronsmovieapi.netlify.app/",
  },

  {
    title: "React Portfolio",
    description: `
      Designed and developed the React portfolio you're currently viewing to
      showcase my professional experience, technical skills, production projects,
      and personal software development work.
    `,
    githubLink: "https://github.com/adrury0726/ReactPortfolio/tree/master",
  },

  {
    title: "Python Chat Room",
    description: `
      Developed a client/server chat application in Python that allows multiple
      users to connect to a locally hosted server, choose a display name, and
      communicate with other connected users.
    `,
    githubLink: "https://github.com/adrury0726/Chat_Room",
  },

  {
    title: "Blackjack Simulation",
    description: `
      Developed a blackjack simulation in Python that implements game logic for
      playing against a computerized dealer. This was an early personal project
      that helped strengthen my understanding of application state, conditional
      logic, and object-oriented programming.
    `,
    githubLink: "https://github.com/adrury0726/Blackjack-Game",
  },
];

  return (
    <Container sx={{ padding: "2rem 0" }}>
      <Typography
        variant="h2"
        className="header"
        gutterBottom
        sx={{ textAlign: "center" }}
      >
        My Projects
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {projectData.map((project, index) => (
          <Grid item key={index} xs={12} sm={6} md={4}>
            <ProjectCard {...project} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Projects;
