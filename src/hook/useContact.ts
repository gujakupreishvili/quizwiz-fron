import { ContactRequest } from "@/services/contactRequest"
import { useQuery } from "@tanstack/react-query"

export const useContact = () => {
  const {data} = useQuery({
    queryKey: ["ContactRequest"],
    queryFn: ContactRequest,
  })
  return {
    data
  }
}