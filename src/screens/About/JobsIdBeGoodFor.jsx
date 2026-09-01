import React, { useContext } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "../../App.css";
import GoodFitSection from "./JobsGoodFor/GoodFitSection";
import { ThemeContext } from "../HomePage/BackgroundThemes/ThemeContext";

const Experiences = () => {
  const seniorSoftwareEngineerReasons = [
    "Built and maintained production software supporting the complete equipment financing lifecycle, from application submission through underwriting, documentation, and funding.",
    "Contributed to major architectural decisions across application, database, cloud, and integration layers.",
    "Developed full-stack solutions using C#, ASP.NET, JavaScript, React, HTML/CSS, SQL Server, and Microsoft Azure.",
    "Designed complex business-rule systems including credit decisioning, risk scoring, pricing, restrictions, and automated financial workflows.",
    "Owned features and systems from initial requirements and architecture through development, testing, deployment, and production support.",
  ];

  const fullStackEngineerReasons = [
    "Developed both customer-facing and internal web applications using JavaScript, React, HTML/CSS, C#, ASP.NET, and SQL Server.",
    "Built end-to-end features spanning user interfaces, server-side application logic, databases, APIs, and third-party integrations.",
    "Integrated applications with services including Equifax, PayNet, DocuSign, and banking systems.",
    "Designed relational database structures, stored procedures, functions, and backend services supporting complex financial workflows.",
    "Troubleshot and maintained production applications across the full technology stack.",
  ];

  const backendEngineerReasons = [
    "Extensive experience developing backend systems using C#, ASP.NET, SQL Server, REST APIs, webhooks, and Azure Functions.",
    "Designed complex SQL Server stored procedures, functions, relational data models, scheduled jobs, and business-rule engines.",
    "Built integrations with Equifax, PayNet, DocuSign, Wells Fargo, and other third-party services.",
    "Developed automated workflows for credit processing, document management, notifications, ACH/NACHA processing, wire payments, and funding operations.",
    "Designed systems emphasizing data integrity, auditability, automation, reliability, and maintainability.",
  ];

  const cloudPlatformEngineerReasons = [
    "Helped architect and build a production Microsoft Azure environment from the ground up.",
    "Worked with Azure Virtual Machines, App Services, Azure Functions, Application Gateway/WAF, networking, VPN connectivity, firewalls, and identity management.",
    "Managed IIS-hosted applications, SSL/TLS certificates, DNS, networking, and production infrastructure troubleshooting.",
    "Helped establish Microsoft Entra ID and Microsoft 365 environments supporting company-wide identity, access, and employee onboarding.",
    "Worked across both application development and infrastructure, providing an understanding of how software behaves throughout the complete production environment.",
  ];

  const devOpsEngineerReasons = [
    "Designed and maintained CI/CD pipelines using GitHub Actions and self-hosted Windows runners.",
    "Automated deployments across test and production environments for applications, database scripts, and supporting services.",
    "Worked with Git, GitHub, PowerShell, IIS, Azure, SQL Server, and Windows-based production infrastructure.",
    "Implemented deployment workflows, environment separation, branch strategies, and automated operational processes.",
    "Combined software development and infrastructure experience to troubleshoot issues across application, deployment, server, and networking layers.",
  ];

  const technicalLeadReasons = [
    "Played a major role in architectural and technical decisions while helping build a financial technology platform from the ground up.",
    "Helped take a startup from zero production infrastructure to processing live financing applications within approximately three months.",
    "Worked directly with business stakeholders to translate operational requirements into technical systems and software solutions.",
    "Owned complex projects spanning application development, databases, infrastructure, integrations, security, and deployment.",
    "Collaborated closely with other engineers while helping establish development patterns, architecture, infrastructure, and tooling for a new engineering organization.",
  ];

  const fintechEngineerReasons = [
    "Professional experience building software specifically for equipment finance and commercial leasing operations.",
    "Developed systems supporting underwriting, credit decisioning, risk scoring, pricing, documentation, application processing, and funding.",
    "Built integrations with Equifax and PayNet for consumer and commercial credit data.",
    "Engineered ACH/NACHA and wire-payment automation supporting financial disbursement workflows.",
    "Developed systems requiring strong auditability, data integrity, business-rule enforcement, and financial calculation accuracy.",
  ];

  const { theme } = useContext(ThemeContext);

  return (
    <Accordion className="accordion-custom accordion-experiences">
      <AccordionSummary
        expandIcon={
          <ExpandMoreIcon
            style={{ color: theme === "light" ? "#000" : "white" }}
          />
        }
      >
        <Typography
          variant="h4"
          className={theme === "light" ? "light-mode-h4" : ""}
        >
          Positions That Align With My Experience
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        <div className="experience-section experience-section-first">
          <GoodFitSection
            title="Senior Software Engineer"
            goodfit={seniorSoftwareEngineerReasons}
          />
        </div>

        <div className="experience-section">
          <GoodFitSection
            title="Senior Full-Stack Software Engineer"
            goodfit={fullStackEngineerReasons}
          />
        </div>

        <div className="experience-section">
          <GoodFitSection
            title="Backend / .NET Software Engineer"
            goodfit={backendEngineerReasons}
          />
        </div>

        <div className="experience-section">
          <GoodFitSection
            title="Cloud / Platform Engineer"
            goodfit={cloudPlatformEngineerReasons}
          />
        </div>

        <div className="experience-section">
          <GoodFitSection
            title="DevOps Engineer"
            goodfit={devOpsEngineerReasons}
          />
        </div>

        <div className="experience-section">
          <GoodFitSection
            title="Technical Lead / Lead Software Engineer"
            goodfit={technicalLeadReasons}
          />
        </div>

        <div className="experience-section">
          <GoodFitSection
            title="FinTech / Financial Software Engineer"
            goodfit={fintechEngineerReasons}
          />
        </div>
      </AccordionDetails>
    </Accordion>
  );
};

export default Experiences;