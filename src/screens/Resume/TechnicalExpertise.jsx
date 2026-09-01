import React, { useContext } from "react";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import Icon from "@mui/icons-material/StarBorder";
import { ThemeContext } from "../HomePage/BackgroundThemes/ThemeContext";

const technicalExpertise = [
  {
    title: "Programming Languages",
    description: "C#, JavaScript, SQL/T-SQL, Python, PowerShell, Java",
    Icon: Icon,
  },
  {
    title: "Frontend Development",
    description: "React, JavaScript, HTML5, CSS3, Redux, Material-UI, Bootstrap",
    Icon: Icon,
  },
  {
    title: "Backend & API Development",
    description:
      "C#, .NET, ASP.NET Web Forms, Node.js, REST APIs, Webhooks, Azure Functions",
    Icon: Icon,
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "Microsoft Azure, Azure Virtual Machines, App Services, Application Gateway/WAF, Entra ID, VPNs, Networking, Firewalls",
    Icon: Icon,
  },
  {
    title: "Database Engineering",
    description:
      "Microsoft SQL Server, T-SQL, Relational Database Design, Stored Procedures, Functions, SQL Agent",
    Icon: Icon,
  },
  {
    title: "DevOps & CI/CD",
    description:
      "Git, GitHub, GitHub Actions, Self-Hosted Runners, CI/CD, PowerShell, Automated Deployments",
    Icon: Icon,
  },
  {
    title: "Web & Server Administration",
    description:
      "IIS, SSL/TLS Certificates, DNS, Application Gateway, Production Deployment & Troubleshooting",
    Icon: Icon,
  },
  {
    title: "Enterprise Integrations",
    description:
      "Equifax, PayNet, DocuSign, Wells Fargo, Microsoft 365, REST APIs, Webhooks, BMO, Price Digest",
    Icon: Icon,
  },
  {
    title: "Financial Systems",
    description:
      "Equipment Finance & Leasing, Credit Decisioning, Risk Scoring, ACH/NACHA, Wire Processing, Payment Automation",
    Icon: Icon,
  },
  {
    title: "Development Tools",
    description:
      "Visual Studio, Visual Studio Code, SSMS, GitHub, Azure Portal",
    Icon: Icon,
  },
];

const TechnicalExpertise = () => {
  const { theme } = useContext(ThemeContext);

  const cardBackgroundColor =
    theme === "light" ? "#ffffff" : theme === "dark" ? "#2d2d37" : "#1e1e1e";
  const titleColor =
    theme === "light" ? "#007bff" : theme === "dark" ? "#bb86fc" : "#ff4081";
  const descriptionColor = theme === "light" ? "#000000" : "#ffffff";

  return (
    <Box sx={{ color: descriptionColor, padding: "100px" }}>
      <Typography className="header" gutterBottom sx={{ textAlign: "center" }}>
        <span style={{ fontSize: "50px" }}>Technical Expertise</span>
      </Typography>
      <Grid container spacing={2}>
        {technicalExpertise.map((tech, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                backgroundColor: cardBackgroundColor,
                color: descriptionColor,
                fontWeight: "bold",
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "5px",
                  }}
                >
                  <tech.Icon sx={{ marginRight: "10px", color: titleColor }} />
                  <Typography
                    variant="subtitle1"
                    component="p"
                    sx={{ color: titleColor }}
                  >
                    {tech.title}
                  </Typography>
                </Box>
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{ color: descriptionColor }}
                >
                  {tech.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default TechnicalExpertise;
