import { ROUTES } from "@/config";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import type { FilterRecord } from "./filterHookType";
import {
  filtersToSearchParams,
  getInitialFilters,
  hasFilterChanges,
  toggleArrayValue,
} from "./filterUtils/parseFiltersFromUrl";
import { useAuth } from "@/hook/authHook/useAuth";

export const useFilter = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isLoggedIn = useAuth();

  const [originalFilters] = useState<FilterRecord>(() =>
    getInitialFilters(searchParams)
  );

  const [filters, setFilters] = useState<FilterRecord>(() =>
    getInitialFilters(searchParams)
  );

  const toggleArrayFilter = (filterKey: string, id: number) => {
    setFilters((prev) => {
      const currentArray = (prev[filterKey] as number[]) || [];
      return {
        ...prev,
        [filterKey]: toggleArrayValue(currentArray, id),
      };
    });
  };

  const toggleBooleanFilter = (filterKey: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterKey]: !prev[filterKey],
    }));
  };

  const setStringFilter = (filterKey: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterKey]: prev[filterKey] === value ? "" : value,
    }));
  };

  const toggleFilter = (filterKey: string, id?: number) => {
    if (id !== undefined) {
      toggleArrayFilter(filterKey, id);
    } else {
      toggleBooleanFilter(filterKey);
    }
  };

  const clearAll = () => {
    setFilters({
      categories: [],
      levels: [],
    });
    navigate(ROUTES.LIST);
  };

  const applyFilters = () => {
    const params = filtersToSearchParams(filters);
    navigate(params.toString() ? `/list?${params}` : ROUTES.LIST);
  };

  const hasActiveFilters =
    (filters.categories as number[])?.length > 0 ||
    (filters.levels as number[])?.length > 0 ||
    !!filters.sort ||
    !!filters.my_quizzes ||
    !!filters.not_completed;

  const hasChanges = hasFilterChanges(filters, originalFilters);

  return {
    filters,
    toggleFilter,
    toggleArrayFilter,
    toggleBooleanFilter,
    setStringFilter,
    clearAll,
    applyFilters,
    hasChanges,
    isLoggedIn,
    hasActiveFilters,
  };
};
