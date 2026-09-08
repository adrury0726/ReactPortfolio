import React, {
  useEffect,
  useState,
} from "react";

const TypingText = ({
  text,
  speed = 40,
  startDelay = 300,
}) => {
  const [displayedText, setDisplayedText] =
    useState("");

  useEffect(() => {
    let currentIndex = 0;

    let typingTimeout = null;

    const startTypingTimeout = setTimeout(() => {
      const typeCharacter = () => {
        currentIndex += 1;

        setDisplayedText(
          text.substring(0, currentIndex)
        );

        if (currentIndex < text.length) {
          typingTimeout = setTimeout(
            typeCharacter,
            speed
          );
        }
      };

      typeCharacter();
    }, startDelay);

    return () => {
      clearTimeout(startTypingTimeout);

      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
    };
  }, [
    text,
    speed,
    startDelay,
  ]);

  return (
    <span>
      {displayedText}
    </span>
  );
};

export default TypingText;