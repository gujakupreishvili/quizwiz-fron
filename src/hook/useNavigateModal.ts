import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRedirectFrom } from "./useRedirectFrom";

export const useNavigateModal = () => {
  const navigate = useNavigate();
  const from = useRedirectFrom();
  const [visible, setVisible] = useState(false);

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

  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return {
    handleContentClick,
    handleOverlayClick,
    visible,
  };
};