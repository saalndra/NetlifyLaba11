import React, { useRef, useState } from "react";
import { animate } from "motion";

const Light = ({ color, active, onClick }) => {
  const ref = useRef(null);
  const [blinking, setBlinking] = useState(false);

  const handleClick = () => {
    if (!blinking) {
      setBlinking(true);
      const element = ref.current;
      animate(
        element,
        { filter: ["brightness(1)", "brightness(1.5)", "brightness(0.3)", "brightness(1)"] },
        { duration: 0.6 }
      ).finished.then(() => setBlinking(false));
    }
    onClick();
  };

  return (
    <div
      ref={ref}
      className={`light ${color} ${active ? "active" : ""}`}
      aria-label={`${color} light${active ? " (active)" : ""}`}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    />
  );
};

export default Light;
