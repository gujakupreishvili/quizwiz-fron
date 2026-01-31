import { useState, useEffect } from "react";

interface UseCountdownTimerProps {
  durationInMinutes: number; 
  onTimeUp?: () => void;
}

export const useCountdown = ({ durationInMinutes, onTimeUp }: UseCountdownTimerProps) => {
  const totalSeconds = durationInMinutes * 60; 
  const [timeRemaining, setTimeRemaining] = useState(totalSeconds);
  const [isSubmitted, setIsSubmitted] = useState(false);


  useEffect(() => {
    if (durationInMinutes > 0) {
      setTimeRemaining(durationInMinutes * 60);
    }
  }, [durationInMinutes]);

 
  useEffect(() => {
    if (timeRemaining <= 0 || isSubmitted) {
      if (timeRemaining <= 0 && onTimeUp) {
        onTimeUp();
      }
      return;
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [ onTimeUp]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };


  const getTimeTaken = () => {
    return totalSeconds - timeRemaining;
  };

  return {
    timeRemaining,
    formatTime,
    getTimeTaken,
    totalSeconds,
    setIsSubmitted,
  };
};