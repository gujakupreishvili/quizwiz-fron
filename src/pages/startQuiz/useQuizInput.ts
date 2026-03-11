import { useState } from "react";
import { useStart } from "@/hook";
import { useSendQuiz } from "@/hook/quizHook/useSendQuiz";
import { useCountdown } from "./useCountDown";
import type { Question } from "./startQuizType";
import { useFormatTime } from "./useFormatTime";

export const useQuizInput = () => {
  const { data } = useStart();
  const { mutation: sendQuiz, quizResult } = useSendQuiz();

  const [selectedAnswers, setSelectedAnswers] = useState<{
    [key: number]: number[];
  }>({});
  const [showModal, setShowModal] = useState(false);

  const quizDuration = data?.data?.duration || 0;

  const handleSubmit = () => {
    if (!data?.data?.id) return;

    const timeTaken = getTimeTaken();
    const answersWithEmptyArrays: { [key: number]: number[] } = {};

    data?.data?.questions?.forEach((question: Question) => {
      answersWithEmptyArrays[question.id] = selectedAnswers[question.id] || [];
    });

    const payload = {
      answers: answersWithEmptyArrays,
      time_taken: timeTaken,
    };

    setIsSubmitted(true);

    sendQuiz.mutate(
      {
        id: data.data.id,
        payload,
      },
      {
        onSuccess: () => {
          setShowModal(true);
        },
      }
    );
  };

  const { timeRemaining, getTimeTaken, setIsSubmitted } = useCountdown({
    durationInMinutes: quizDuration,
    onTimeUp: handleSubmit,
  });

  const formatTime = useFormatTime(timeRemaining);
  
  const toggleAnswer = (
    questionId: number,
    answerId: number,
    maxPoints: number
  ) => {
    const prev = selectedAnswers[questionId] || [];
    let updated: number[];
  
    if (prev.includes(answerId)) {
      updated = prev.filter((id) => id !== answerId);
    } else if (prev.length >= maxPoints) {
      updated = [...prev.slice(1), answerId];
    } else {
      updated = [...prev, answerId];
    }
  
    setSelectedAnswers((prevState) => ({
      ...prevState,
      [questionId]: updated,
    }));
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedAnswers({});
  };

  return {
    data,
    selectedAnswers,
    toggleAnswer,
    handleSubmit,
    timeRemaining,
    formatTime,
    totalQuestions: data?.data?.questions?.length || 0,
    showModal,
    quizResult,
    closeModal,
  };
};
