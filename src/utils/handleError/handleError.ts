
import axios from "axios";
import type { NavigateFunction } from "react-router-dom";
import { ROUTES } from "@/config";

export const handleAxiosError = (
  error: unknown,
  navigate: NavigateFunction
) => {
  if (!axios.isAxiosError(error)) return;

  const status = error.response?.status;

  if (status === 404) {
    navigate(ROUTES.NOTFOUND);
  }

  if (status === 500) {
    navigate(ROUTES.INTERNAL);
  }
};