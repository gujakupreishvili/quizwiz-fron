import { ROUTES } from "@/config";
import { useNavigate } from "react-router-dom";

export const useNavigateModal = () => {
  const navigate = useNavigate();

  const handleOverlayClick = () => {
    navigate(ROUTES.LIST);
  };

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
  };

  return{
    handleContentClick,
    handleOverlayClick
  }
}