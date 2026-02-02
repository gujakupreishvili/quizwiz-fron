import { axiosInstance } from "@/lib/axiosInstance"

export const ContactRequest =  () => {
  return axiosInstance.get("/api/contact")
}