import { startQuizRequest } from "@/services/startQuizRequest";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

export const useStart = () => {
  const { id } = useParams<{ id: string }>();
  const { data } = useQuery({
    queryKey: ["StartQuiz", id],
    queryFn: () => startQuizRequest(Number(id)),
    enabled: !!id,
  });
  return {
    data,
  };
};
