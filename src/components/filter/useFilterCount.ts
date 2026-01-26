import { useSearchParams } from "react-router-dom";

export const useFilterCount = () => {
  const [searchParams] = useSearchParams();
  let count = 0;

  const levels = searchParams.get("levels");
  if (levels) count += levels.split(",").length;

  const categories = searchParams.get("categories");
  if (categories) count += categories.split(",").length;

  if (
    searchParams.get("my_quizzes") === "1" ||
    searchParams.get("my_quizzes") === "true"
  ) {
    count += 1;
  }

  if (
    searchParams.get("not_completed") === "1" ||
    searchParams.get("not_completed") === "true"
  ) {
    count += 1;
  }
  return {
    count,
  };
};
