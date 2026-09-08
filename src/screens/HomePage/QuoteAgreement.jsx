import React, { useState } from "react";

import ThumbUpRoundedIcon from "@mui/icons-material/ThumbUpRounded";
import ThumbDownRoundedIcon from "@mui/icons-material/ThumbDownRounded";

import AnnoyedImg from "../../images/MichaelScottAnnoyed.webp";
import HappyImg from "../../images/DwightHappy.webp";

import "./Home.css";

function QuoteAgreement() {
  const [like, setLike] = useState(null);

  const handleThumbsUp = () => {
    setLike((current) => (current === "up" ? null : "up"));
  };

  const handleThumbsDown = () => {
    setLike((current) => (current === "down" ? null : "down"));
  };

  return (
    <div className="quote-agreement">
      <p className="quote-question">Do you agree with Malala?</p>

      <div className="quote-actions">
        <button
          type="button"
          className={`quote-action-button quote-action-up ${
            like === "up" ? "selected" : ""
          }`}
          onClick={handleThumbsUp}
          aria-label="Agree with quote"
        >
          <ThumbUpRoundedIcon />

          <span>Absolutely</span>
        </button>

        <button
          type="button"
          className={`quote-action-button quote-action-down ${
            like === "down" ? "selected" : ""
          }`}
          onClick={handleThumbsDown}
          aria-label="Disagree with quote"
        >
          <ThumbDownRoundedIcon />

          <span>Nope</span>
        </button>
      </div>

      {like && (
        <div className="quote-reaction">
          <img
            src={like === "up" ? HappyImg : AnnoyedImg}
            alt={
              like === "up"
                ? "Dwight happily approving"
                : "Michael Scott looking disappointed"
            }
          />

          <div className="quote-reaction-copy">
            <span className="quote-reaction-label">
              {like === "up" ? "CORRECT ANSWER" : "UH OH"}
            </span>

            <p>
              {like === "up"
                ? "Of course you do. Dwight approves."
                : "Michael Scott would like to have a word with you."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuoteAgreement;