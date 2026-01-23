import { axiosInstance } from "@/lib/axiosInstance";
import type { TSLoginSchema } from "@/pages/login/types";
import type { AxiosResponse } from "axios";

export const loginRequest = (data: TSLoginSchema): Promise<AxiosResponse> => {
  return axiosInstance.post("/api/login", data);
};
