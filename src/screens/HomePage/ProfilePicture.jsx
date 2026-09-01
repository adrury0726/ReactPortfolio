import React, { useContext } from "react";
import { Grid, Typography, Box } from "@mui/material";
import AboutMe from "../../images/WebIntroduction.mp4";
import Thumbnail from "../../images/IntroThumbnail.jpg";
import { ThemeContext } from "./BackgroundThemes/ThemeContext";

function ProfilePicture() {
  const { theme } = useContext(ThemeContext);

  return (
    <Box sx={{ flexGrow: 1, padding: 2, marginTop: 25 }}>
      <Grid container spacing={2} alignItems="center" justifyContent="center">
        <Grid item xs={12} md={6}>
          <Typography
  variant="h6"
  sx={{
    fontFamily: "Arial",
    fontSize: "25px",
    backgroundColor: theme === "light" ? "white" : "#1e1e1e",
    color: theme === "light" ? "#000" : "pink",
    textAlign: "left",
    maxWidth: "600px",
    mx: "auto",
    padding: 1,
  }}
>
  I'm Aaron Drury, a Founding Software Engineer with experience building
  production financial technology from the ground up. My work spans full-stack
  software development, cloud architecture, database engineering, DevOps,
  third-party integrations, financial automation, and production infrastructure.
  
  <br />
  <br />

  At Stellify Capital, I helped take the company from initial technology
  planning to a fully operational financing platform processing live business
  within approximately three months. Since then, I've continued designing and
  developing systems across the entire technology stack, from customer-facing
  applications and C#/.NET services to SQL Server architecture, Microsoft Azure
  infrastructure, CI/CD pipelines, credit decisioning systems, financial
  integrations, and automated business processes.

  <br />
  <br />

  I enjoy solving complex problems and taking ownership of systems from initial
  design through development, deployment, and production support. I'm especially
  interested in opportunities where I can combine software engineering with
  architecture and technical ownership to build reliable systems that solve
  meaningful business problems.

  <br />
  <br />

  I graduated Cum Laude from Colorado Technical University with a Bachelor's
  degree in Information Technology and a 3.6 GPA.
</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box
            sx={{
              width: "100%",
              maxWidth: "400px",
              margin: "auto",
            }}
          >
            <video
              src={AboutMe}
              controls
              poster={Thumbnail}
              style={{ width: "100%", height: "auto" }}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default ProfilePicture;
