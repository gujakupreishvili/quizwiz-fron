import { axiosInstance } from "@/lib/axiosInstance"

export const UserRequest = () => {
  return axiosInstance.get("/api/user")
}