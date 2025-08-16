import  { useState } from "react";

const useHero = () => {
  const [isPhoneView, setIsPhoneView] = useState<boolean>(false);
  const [activePropertyIndex, setActivePropertyIndex] = useState<number>(0);

  const toggleView = () => {
    setIsPhoneView(!isPhoneView);
  };

  const handlePropertyClick = (index: number) => {
    setActivePropertyIndex(index);
  };
  return {toggleView,handlePropertyClick,activePropertyIndex,isPhoneView}
};

export default useHero;
