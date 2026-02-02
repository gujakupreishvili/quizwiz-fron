import { useNavigate } from "react-router-dom";

export const useNavigateModal = () => {
  const navigate = useNavigate();

  const handleOverlayClick = () => {
    navigate("/"); // Home page
  };

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
  };

  return{
    handleContentClick,
    handleOverlayClick
  }
}