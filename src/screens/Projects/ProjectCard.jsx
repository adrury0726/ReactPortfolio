import React, { useContext } from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import TypingText from "./TypingText";
import { ThemeContext } from "../HomePage/BackgroundThemes/ThemeContext";

const ProjectCard = ({ title, description, githubLink, otherLink }) => {
  const { theme } = useContext(ThemeContext);

  const titleColor =
    theme === "light" ? "#007bff" : theme === "dark" ? "#bb86fc" : "#ff69b4";

  const buttonColor =
    theme === "light" ? "#007bff" : theme === "dark" ? "#bb86fc" : "#ff69b4";

  const cardBackgroundColor =
    theme === "light" ? "#ffffff" : theme === "dark" ? "#2d2d37" : "#1e1e1e";

  const textColor =
    theme === "light" ? "#000000" : "#ffffff";

  return (
    <Card
      className="project-card"
      sx={{
        width: 375,
        height: 600,
        margin: "1rem",
        display: "flex",
        flexDirection: "column",
        backgroundColor: cardBackgroundColor,
        color: textColor,
      }}
    >
      {/* Title */}
      <CardContent
        sx={{
          paddingBottom: "8px",
          flexShrink: 0,
        }}
      >
        <Typography
          variant="h5"
          component="div"
          sx={{
            color: titleColor,
          }}
        >
          <TypingText text={title} speed={50} />
        </Typography>
      </CardContent>

      {/* Scrollable Description */}
      <CardContent
        className="project-card-description"
        sx={{
          flex: 1,
          overflowY: "auto",
          paddingTop: "8px",
          paddingRight: "16px",
          minHeight: 0,
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontFamily: "'Roboto', sans-serif",
            fontSize: "15px",
            lineHeight: 1.6,
            color: textColor,
          }}
        >
          <TypingText text={description} speed={1} />
        </Typography>
      </CardContent>

      {/* Buttons */}
      <CardActions
        sx={{
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "0.5rem",
          padding: "16px",
        }}
      >
        {otherLink && (
          <Button
            size="small"
            sx={{ color: buttonColor }}
            href={otherLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Click Here To Try it out!
          </Button>
        )}

        {githubLink && (
          <Button
            size="small"
            sx={{ color: buttonColor }}
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<GitHubIcon />}
          >
            View Project on GitHub
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default ProjectCard;