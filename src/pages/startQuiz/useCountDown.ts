import { useState, useEffect, useRef } from "react";
import type { UseCountdownTimerProps } from "./startQuizType";

export const useCountdown = ({ durationInMinutes, onTimeUp }: UseCountdownTimerProps) => {
  const totalSeconds = durationInMinutes * 60; 
  const [timeRemaining, setTimeRemaining] = useState(totalSeconds);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const onTimeUpRef = useRef(onTimeUp);


  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    if (durationInMinutes > 0) {
      setTimeRemaining(durationInMinutes * 60);
      setIsSubmitted(false);
    }
  }, [durationInMinutes]);


  useEffect(() => {

    if (isSubmitted || timeRemaining <= 0) {
      if (timeRemaining <= 0 && onTimeUpRef.current && !isSubmitted) {
        onTimeUpRef.current();
      }
      return;
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeRemaining, isSubmitted]);

  const getTimeTaken = () => {
    return totalSeconds - timeRemaining;
  };

  return {
    timeRemaining,
    getTimeTaken,
    totalSeconds,
    setIsSubmitted,
  };
};