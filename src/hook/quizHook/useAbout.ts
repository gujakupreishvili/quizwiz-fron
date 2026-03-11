import { moreAboutQuizRequest } from "@/services/moreAboutQuizRequest";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

export const useAbout = () => {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading } = useQuery({
    queryKey: ["AboutQuiz", id],
    queryFn: () => moreAboutQuizRequest(Number(id)),
    enabled: !!id,
  });
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);
  return {
    data,
    isLoading
  };
};
