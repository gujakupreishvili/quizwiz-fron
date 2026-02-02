import type { FilterResult } from "./quizHookType";

export const parseFiltersFromSearchParams = (
  searchParams: URLSearchParams
): FilterResult => {
  const result: FilterResult = {};

  searchParams.forEach((value, key) => {
    switch (key) {
      case "my_quizzes":
      case "not_completed":
        result[key] = value === "true"; 
        break;

      case "sort":
        result[key] = value;
        break;

      case "levels":
      case "categories": {
        const parsed = value
          .split(",")
          .map(Number)
          .filter(Boolean);

        if (parsed.length > 0) {
          result[key] = parsed;
        }
        break;
      }

      default:
        break;
    }
  });

  return result;
};