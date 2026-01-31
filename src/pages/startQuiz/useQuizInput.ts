// useQuizInput.ts
import { useState } from "react";
import { useStart } from "@/hook";
import { useSendQuiz } from "@/hook/quizHook/useSendQuiz";
import { useCountdown } from "./useCountDown";
import type { Question } from "./startQuizType";

export const useQuizInput = () => {
  const { data } = useStart();
  const { mutation: sendQuiz, quizResult } = useSendQuiz();

  const [selectedAnswers, setSelectedAnswers] = useState<{
    [key: number]: number[];
  }>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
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

  const { timeRemaining, formatTime, getTimeTaken, setIsSubmitted } =
    useCountdown({
      durationInMinutes: quizDuration,
      onTimeUp: handleSubmit,
    });

  const toggleAnswer = (
    questionId: number,
    answerId: number,
    maxPoints: number
  ) => {
    const prev = selectedAnswers[questionId] || [];
    let updated: number[];

    if (prev.includes(answerId)) updated = prev.filter((id) => id !== answerId);
    else updated = [...prev, answerId];

    if (updated.length > maxPoints) return;

    setSelectedAnswers((prevState) => ({
      ...prevState,
      [questionId]: updated,
    }));
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
  };

  return {
    data,
    selectedAnswers,
    toggleAnswer,
    handleSubmit,
    timeRemaining,
    formatTime,
    currentQuestionIndex,
    setCurrentQuestionIndex,
    totalQuestions: data?.data?.questions?.length || 0,
    showModal,
    quizResult,
    closeModal,
  };
};