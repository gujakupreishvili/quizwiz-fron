import type { FilterRecord } from "../filterHookType";

export const parseFiltersFromUrl = (
  searchParams: URLSearchParams
): FilterRecord => {
  const result: FilterRecord = {};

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
      case "categories":
        const parsed = value.split(",").map(Number).filter(Boolean);
        if (parsed.length > 0) {
          result[key] = parsed;
        }
        break;

      default:
        break;
    }
  });

  return result;
};

export const toggleArrayValue = (
  currentArray: number[] | undefined,
  id: number
): number[] => {
  const array = currentArray || [];
  return array.includes(id)
    ? array.filter((item) => item !== id)
    : [...array, id];
};

export const filtersToSearchParams = (
  filters: FilterRecord
): URLSearchParams => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    switch (true) {
      case Array.isArray(value) && value.length > 0:
        params.set(key, value.join(","));
        break;

      case typeof value === "boolean" && value === true:
        params.set(key, value ? "true" : "false");
        break;

      case typeof value === "string" && value !== "":
        params.set(key, value);
        break;

      default:
        break;
    }
  });

  return params;
};

export const hasFilterChanges = (
  currentFilters: FilterRecord,
  urlFilters: FilterRecord
): boolean => {
  return Object.keys(currentFilters).some((key) => {
    const current = currentFilters[key];
    const fromUrl = urlFilters[key];

    if (Array.isArray(current)) {
      const urlArray = (fromUrl as number[]) || [];
      return current.join(",") !== urlArray.join(",");
    }

    return current !== fromUrl;
  });
};

export const getInitialFilters = (
  searchParams: URLSearchParams
): FilterRecord => {
  return {
    categories: [],
    levels: [],
    ...parseFiltersFromUrl(searchParams),
  };
};
