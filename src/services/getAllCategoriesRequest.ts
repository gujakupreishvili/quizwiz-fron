import { axiosInstance } from "@/lib/axiosInstance";

export const getAllCategoriesRequest = () => {
  return axiosInstance.get("api/categories");
};
