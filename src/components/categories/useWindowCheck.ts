import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const useWindowCheck = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    if (window.innerWidth < 1024) {
      navigate(`/filters${location.search}`);
    } else {
      setIsModalOpen(!isModalOpen);
    }
  };

  return { isModalOpen, setIsModalOpen, handleClick };
};
