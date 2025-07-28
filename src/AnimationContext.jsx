// AnimationContext.js
import { createContext, useContext, useState } from "react";

const AnimationContext = createContext();

export const AnimationProvider = ({ children }) => {
  const [spaceShipActions, setSpaceShipActions] = useState(null);
  const [animationGroup, setAnimationGroup] = useState(null);

  return (
    <AnimationContext.Provider
      value={{
        spaceShipActions,
        setSpaceShipActions,
        animationGroup,
        setAnimationGroup,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
};

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error("useAnimation must be used within AnimationProvider");
  }
  return context;
};
