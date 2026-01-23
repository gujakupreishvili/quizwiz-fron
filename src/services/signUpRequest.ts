import { axiosInstance } from "@/lib/axiosInstance";
import type { TSsignUpSchema } from "@/pages/signUp/types";
import type { AxiosResponse } from "axios";

export const signUpRequest = (data: TSsignUpSchema): Promise<AxiosResponse> => {
  return axiosInstance.post("/api/register", data);
};
