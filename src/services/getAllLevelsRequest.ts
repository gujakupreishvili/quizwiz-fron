import { axiosInstance } from "@/lib/axiosInstance";

export const getAllLevelsRequest = () => {
  return axiosInstance.get("api/levels");
};
