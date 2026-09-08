import React, { useContext, useEffect, useState } from "react";

import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";

import Cookies from "js-cookie";

import { ThemeContext } from "../HomePage/BackgroundThemes/ThemeContext";

import "./About.css";

const StarRating = () => {
  const { theme } = useContext(ThemeContext);

  const [value, setValue] = useState(null);

  useEffect(() => {
    const savedRating = Cookies.get(`rating-${theme}`);

    if (savedRating) {
      setValue(Number(savedRating));
    } else {
      setValue(null);
    }
  }, [theme]);

  const handleRatingChange = (event, newValue) => {
    setValue(newValue);

    if (newValue) {
      Cookies.set(`rating-${theme}`, newValue, {
        expires: 365,
        sameSite: "LAX",
      });
    }
  };

  const getRatingText = () => {
    switch (value) {
      case 1:
        return "Okay... we'll pretend I didn't see that.";

      case 2:
        return "Fair enough. Maybe one of the other modes is more your style.";

      case 3:
        return "Respectable. Right down the middle.";

      case 4:
        return "I'll take it.";

      case 5:
        return "Excellent choice. Clearly you have great taste.";

      default:
        return "Pick a rating and I'll remember it for this background mode.";
    }
  };

  return (
    <div className="theme-rating-card">
      <div className="theme-rating-copy">
        <p className="about-eyebrow">ONE LAST THING</p>

        <h2>How's the {theme} background?</h2>

        <p>
          Since you're already here, rate this mode. Your choice is stored so
          the site remembers what you thought the next time you visit.
        </p>
      </div>

      <div className="theme-rating-control">
        <Rating
          name={`theme-rating-${theme}`}
          value={value}
          onChange={handleRatingChange}
          size="large"
          emptyIcon={
            <StarIcon
              fontSize="inherit"
              style={{
                opacity: 0.45,
                color: "currentColor",
              }}
            />
          }
        />

        <p className="theme-rating-response">{getRatingText()}</p>
      </div>
    </div>
  );
};

export default StarRating;