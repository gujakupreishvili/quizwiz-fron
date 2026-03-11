import { ROUTES } from "@/config";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const useWindowCheck = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  console.log(isModalOpen, "isodsfvdfdf")
  const navigate = useNavigate();

  const handleClick = () => {
    if (window.innerWidth < 1024) {
      navigate(`${ROUTES.FILTER}${location.search}`);
    } else {
      setIsModalOpen(!isModalOpen);
    }
  };
  console.log(window.innerWidth ,"სფდსდსდ");
  return { isModalOpen, setIsModalOpen, handleClick };
};
