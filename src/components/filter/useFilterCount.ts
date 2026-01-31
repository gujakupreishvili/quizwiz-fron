import { useSearchParams } from "react-router-dom";

export const useFilterCount = () => {
  const [searchParams] = useSearchParams();
  let count = 0;

  const levels = searchParams.get("levels");
  if (levels) count += levels.split(",").length;

  const categories = searchParams.get("categories");
  if (categories) count += categories.split(",").length;

  const myQuizzes = searchParams.get("my_quizzes");
  if (myQuizzes === "1" || myQuizzes === "true") count += 1;

  const notCompleted = searchParams.get("not_completed");
  if (notCompleted === "1" || notCompleted === "true") count += 1;

  const sort = searchParams.get("sort");
  if (sort) count += 1;

  return { count };
};
