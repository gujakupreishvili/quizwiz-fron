import { axiosInstance } from "@/lib/axiosInstance";

export const getAllCategories = () => {
  return axiosInstance.get("api/categories");
};
