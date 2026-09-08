import React from "react";

import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import WebRoundedIcon from "@mui/icons-material/WebRounded";
import ApiRoundedIcon from "@mui/icons-material/ApiRounded";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import DnsRoundedIcon from "@mui/icons-material/DnsRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import AccountBalanceRoundedIcon from "@mui/icons-material/AccountBalanceRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";

import "./Resume.css";

const technicalExpertise = [
  {
    title: "Programming Languages",
    description:
      "C#, JavaScript, SQL/T-SQL, Python, PowerShell, Java",
    Icon: CodeRoundedIcon,
  },
  {
    title: "Frontend Development",
    description:
      "React, JavaScript, HTML5, CSS3, Redux, Material UI, Bootstrap",
    Icon: WebRoundedIcon,
  },
  {
    title: "Backend & APIs",
    description:
      "C#, .NET, ASP.NET Web Forms, Node.js, REST APIs, Webhooks, Azure Functions",
    Icon: ApiRoundedIcon,
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "Microsoft Azure, Virtual Machines, App Services, Application Gateway/WAF, Entra ID, VPNs, Networking, Firewalls",
    Icon: CloudRoundedIcon,
  },
  {
    title: "Database Engineering",
    description:
      "Microsoft SQL Server, T-SQL, Relational Design, Stored Procedures, Functions, SQL Agent",
    Icon: StorageRoundedIcon,
  },
  {
    title: "DevOps & CI/CD",
    description:
      "Git, GitHub, GitHub Actions, Self-Hosted Runners, CI/CD, PowerShell, Automated Deployments",
    Icon: AccountTreeRoundedIcon,
  },
  {
    title: "Web & Server Administration",
    description:
      "IIS, SSL/TLS, DNS, Application Gateway, Production Deployment, Troubleshooting",
    Icon: DnsRoundedIcon,
  },
  {
    title: "Enterprise Integrations",
    description:
      "Equifax, PayNet, DocuSign, Wells Fargo, Microsoft 365, BMO, Price Digest, REST APIs",
    Icon: HubRoundedIcon,
  },
  {
    title: "Financial Systems",
    description:
      "Equipment Finance, Credit Decisioning, Risk Scoring, ACH/NACHA, Wires, Payment Automation",
    Icon: AccountBalanceRoundedIcon,
  },
  {
    title: "Development Tools",
    description:
      "Visual Studio, VS Code, SSMS, GitHub, Azure Portal",
    Icon: BuildRoundedIcon,
  },
];

const TechnicalExpertise = () => {
  return (
    <div className="resume-skills-grid">
      {technicalExpertise.map(({ title, description, Icon }) => (
        <article className="resume-skill-card" key={title}>
          <div className="resume-skill-icon">
            <Icon />
          </div>

          <div>
            <h3>{title}</h3>

            <p>{description}</p>
          </div>
        </article>
      ))}
    </div>
  );
};

export default TechnicalExpertise;