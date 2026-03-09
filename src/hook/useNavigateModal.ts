import { useNavigate } from "react-router-dom";
import { useRedirectFrom } from "./useRedirectFrom";

export const useNavigateModal = () => {
  const navigate = useNavigate();

  const from = useRedirectFrom();

  const handleOverlayClick = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(from);
    }
  };
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return {
    handleContentClick,
    handleOverlayClick,
  };
};
