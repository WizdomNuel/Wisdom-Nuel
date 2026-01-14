import React, { useState, useEffect } from 'react';

interface TypewriterTextProps {
  phrases: string[];
  className?: string;
  cursorColor?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

const TypewriterText: React.FC<TypewriterTextProps> = ({
  phrases,
  className = "",
  cursorColor = "text-neon-cyan",
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 2000
}) => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText === currentPhrase) {
      // Pause at end of typing before starting to delete
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayedText === '') {
      // Pause at end of deleting before typing next phrase
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 500);
    } else {
      // Typing or Deleting characters
      const speed = isDeleting ? deletingSpeed : typingSpeed;
      timeout = setTimeout(() => {
        if (isDeleting) {
          setDisplayedText((prev) => prev.slice(0, -1));
        } else {
          setDisplayedText((prev) => currentPhrase.slice(0, prev.length + 1));
        }
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentPhraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={className}>
      {displayedText}
      <span className={`${cursorColor} ml-0.5 animate-pulse font-light`}>|</span>
    </span>
  );
};

export default TypewriterText;