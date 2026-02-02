import { sendQuizRequest } from "@/services/sendQuizRequest";
import type { QuizSubmitPayload } from "@/pages/startQuiz/startQuizType";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { QuizResultData } from "@/modals/finishedQuiz/finishedtype";

export const useSendQuiz = () => {
  const [quizResult, setQuizResult] = useState<{ data: QuizResultData } | undefined>(undefined);

  const mutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: QuizSubmitPayload }) =>
      sendQuizRequest(id, payload),
    onSuccess: (data) => {
      console.log("Quiz submitted successfully:", data);
      setQuizResult(data.data);
    },
    onError: (error: any) => {
      console.error("Failed to submit quiz:", error);
      console.error("Response data:", error.response?.data);
      console.error("Sent payload:", error.config?.data);
    },
  });

  return { mutation, quizResult };
};