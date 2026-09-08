import React, { useState } from "react";

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";

import "./Resume.css";

const experiences = [

{
  title: "Founding Software Engineer at Stellify Capital",
  date: "April 2025-Present",
  description: `
    Founding software engineer who helped build Stellify Capital's technology organization,
    cloud infrastructure, and core financial platform from the ground up. Helped take the
    company from initial architecture and infrastructure planning to processing live financing
    applications and generating business within approximately three months. Contributed across
    full-stack application development, cloud architecture, database engineering, DevOps,
    financial automation, third-party integrations, security, and internal IT systems supporting
    the company's end-to-end equipment leasing operations.
  `,
  tasksTitle: "Key Contributions & Technologies",
  tasks: [
    "Helped take Stellify Capital from zero production infrastructure to a fully operational financing platform processing live applications and generating business within approximately three months of founding.",
    "Played a key role in designing and developing the company's core financial platform, supporting the complete financing lifecycle from broker application submission through underwriting, credit decisioning, documentation, funding, and ongoing operational processing.",
    "Helped architect and build the company's Azure cloud environment from the ground up, including Azure Virtual Machines, App Services, Azure Functions, Application Gateway/WAF, networking, VPN connectivity, firewall configuration, certificates, identity/access management, and supporting production infrastructure.",
    "Built broker-facing application workflows and internal operational tools used by employees to submit, review, underwrite, process, document, and fund equipment financing applications.",
    "Designed and implemented third-party integrations with Equifax, PayNet, and DocuSign, enabling automated consumer and commercial credit retrieval, credit analysis, electronic document generation, signature tracking, and application processing.",
    "Designed and developed credit decisioning, risk-scoring, pricing, and underwriting systems using SQL Server, Equifax, PayNet, and internally developed business rules to support automated and analyst-driven financing decisions.",
    "Engineered automated financial disbursement workflows for ACH/NACHA and wire payments, including banking file generation, payment processing logic, scheduling, validation, and integration with Wells Fargo funding operations.",
    "Designed and maintained CI/CD pipelines using GitHub Actions and self-hosted Windows runners, automating application, database, and scripting deployments across test and production environments.",
    "Built and maintained extensive SQL Server infrastructure including relational data models, stored procedures, functions, SQL Agent jobs, audit/history systems, scoring engines, restrictions engines, and other business-rule-driven backend processes.",
    "Developed backend services, APIs, scheduled Azure Functions, webhook processors, email notification systems, and automated workflows used to reduce manual operational work across credit processing, document management, funding, and application servicing.",
    "Contributed to major architectural decisions across the application and database layers using C#, ASP.NET Web Forms, JavaScript, HTML, CSS, SQL Server, and Microsoft Azure.",
    "Managed and troubleshot production infrastructure across Azure, IIS, SQL Server, Application Gateway/WAF, VPN and network configuration, SSL certificates, firewalls, Microsoft Entra ID, and related security and access-control systems.",
    "Helped establish the company's Microsoft 365 and Entra ID environment, including employee identity management, workstation provisioning, access configuration, software setup, and technical onboarding processes.",
    "Helped build the company's internal technology ecosystem, including its intranet, developer infrastructure, deployment tooling, production monitoring, cloud services, employee computing environment, and internal operational systems."
  ],
},
  {
    title: "Pawnee Leasing Corporation Software Engineer",
    date: "March of 2022—March of 2025",
    description: `
      Collaborate with cross-functional teams, including managers and representatives, to
      conceptualize, design, and implement cutting-edge tools aimed at enhancing the user
      experience for both clients and in-house personnel. Responsibilities encompass the refinement
      and upkeep of existing features, coupled with the proactive development of novel functionalities
      to optimize our web platforms. This role involves intricate problem-solving, extensive code
      debugging, and a commitment to delivering high-quality software solutions.
    `,
    tasksTitle: "Tasks/Skills used at Pawnee Leasing Corporation",
    tasks: [
      "Spearheaded the creation and refinement of features on our websites, ensuring optimal functionality and an enhanced user experience.",
      "Proficiently wrote robust and scalable code, leveraging a diverse set of technologies such as SQL Server, JavaScript, React, HTML/CSS, Node.js, Spring Boot, C#, and Java.",
      "Engaged in collaborative discussions with in-house managers, contributing insights to conceptualize and implement new features while enhancing existing functionalities.",
      "Conducted in-depth troubleshooting and debugging of intricate code to maintain the integrity and efficiency of the software.",
      "Demonstrated versatility by seamlessly alternating between independent tasks and collaborative efforts within a dynamic team of five developers.",
      "Provided valuable assistance to fellow developers, offering expertise in troubleshooting code issues and actively contributing to the creation of innovative solutions.",
    ],
  },
  {
    title: "Price Digest API Integration",
    date: "April-July of 2023",
    description: `
      Led the integration of the Price Digest API to enable seamless access to asset price estimates within our internal network. 
      Price Digest, akin to Kelly Blue Book, provides real-time estimates based on parameters such as year, mileage, make, and model. 
      This project enhanced efficiency by allowing credit analysts to access data directly, eliminating the need for external websites, 
      and expediting the application process for brokers.
    `,
    tasks: [
      "Spearheaded the API integration project, utilizing C# and Visual Studio to fetch essential data via Get Requests.",
      "Designed and implemented SQL Server-based data storage solutions to systematically organize retrieved information.",
      "Developed a user-friendly web interface integrating SQL and JavaScript to present data clearly and efficiently.",
      "Managed version control with Git/GitHub, ensuring smooth collaboration and maintaining code integrity across repositories.",
      "Conducted comprehensive training sessions with executives and managers, demonstrating the integration's functionality and adapting to feedback to meet organizational objectives.",
    ],
  },
  {
    title: "Auto Decisioning System",
    date: "March-June 2024",
    description: `
      Developed and implemented an Auto Decisioning System to automate the loan approval process, significantly enhancing efficiency and accuracy. 
      This system evaluates loan applications based on predefined criteria, ensuring consistent and objective decision-making while reducing manual review times.
    `,
    tasks: [
      "Architected and developed the Auto Decisioning System using advanced algorithms to automate the loan approval process.",
      "Integrated the system with existing databases and external data sources to ensure comprehensive evaluation of loan applications.",
      "Designed intuitive user interfaces to allow credit analysts to review and override decisions when necessary.",
      "Conducted extensive testing and validation to ensure the system's accuracy and reliability.",
      "Provided training and support to end-users, ensuring smooth adoption and effective utilization of the new system.",
    ],
  },
];

const ProfessionalExperience = () => {
  const [expandedItems, setExpandedItems] = useState({
    0: true,
  });

  const toggleExperience = (index) => {
    setExpandedItems((current) => ({
      ...current,
      [index]: !current[index],
    }));
  };

  return (
    <div className="resume-experience-list">
      {experiences.map((experience, index) => {
        const expanded = Boolean(expandedItems[index]);

        return (
          <article
            className={`resume-experience-card ${
              expanded ? "resume-experience-card--expanded" : ""
            }`}
            key={`${experience.title}-${index}`}
          >
            <button
              type="button"
              className="resume-experience-header"
              onClick={() => toggleExperience(index)}
              aria-expanded={expanded}
            >
              <div className="resume-experience-icon">
                <BusinessCenterRoundedIcon />
              </div>

              <div className="resume-experience-heading">
                <span className="resume-experience-date">
                  {experience.date}
                </span>

                <h3>{experience.title}</h3>
              </div>

              <ExpandMoreRoundedIcon
                className={`resume-experience-expand ${
                  expanded
                    ? "resume-experience-expand--open"
                    : ""
                }`}
              />
            </button>

            <div
              className={`resume-experience-details ${
                expanded
                  ? "resume-experience-details--open"
                  : ""
              }`}
            >
              <div className="resume-experience-content">
                {experience.description && (
                  <p className="resume-experience-description">
                    {experience.description.trim()}
                  </p>
                )}

                {experience.tasksTitle && (
                  <h4>{experience.tasksTitle}</h4>
                )}

                {experience.tasks?.length > 0 && (
                  <ul className="resume-task-list">
                    {experience.tasks.map((task, taskIndex) => (
                      <li key={taskIndex}>
                        <CheckCircleOutlineRoundedIcon />

                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default ProfessionalExperience;
