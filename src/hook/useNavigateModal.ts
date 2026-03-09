import { ROUTES } from "@/config";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const useNavigateModal = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  const handleOverlayClick = () => {
    navigate(ROUTES.LIST);
  };

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
  };


  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);
  return{
    handleContentClick,
    handleOverlayClick,
    visible
  }
}