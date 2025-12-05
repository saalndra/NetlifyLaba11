import React, { useEffect, useRef } from "react";
import { animate } from "motion";
import Light from "./Light";
import { useTrafficLights } from "../context/TrafficLightsContext";

const TrafficLights = ({ direction = "vertical" }) => {
  const { currentColor, onColorChange } = useTrafficLights();
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.style.opacity = 0;
    container.style.transform =
      direction === "horizontal" ? "translateX(-100px)" : "translateY(100px)";
    container.offsetHeight;

    animate(container, { opacity: 1, transform: "translate(0,0)" }, { duration: 0.6 });
  }, [direction]);

  const handleClick = (color) => {
    onColorChange(direction, color);
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        className={`card bg-base-300 shadow-2xl p-6 flex ${
          direction === "horizontal" ? "flex-row" : "flex-col"
        } items-center justify-center gap-4 ${
          direction === "horizontal" ? "h-20" : "w-24"
        }`}
      >
        <Light color="red" active={currentColor[direction] === "red"} onClick={() => handleClick("red")} />
        <Light color="yellow" active={currentColor[direction] === "yellow"} onClick={() => handleClick("yellow")} />
        <Light color="green" active={currentColor[direction] === "green"} onClick={() => handleClick("green")} />
      </div>
    </div>
  );
};

export default TrafficLights;
