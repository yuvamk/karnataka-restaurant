"use client";

import React from "react";

interface OrnamentalPatternProps {
  opacity?: number;
  className?: string;
  animate?: boolean;
}

export const OrnamentalPattern: React.FC<OrnamentalPatternProps> = ({
  opacity = 0.06,
  className = "",
  animate = true,
}) => {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      style={{ opacity }}
    >
      <div 
        className={`w-[200%] h-[200%] absolute -top-1/2 -left-1/2 ${
          animate ? "animate-[spin_240s_linear_infinite]" : ""
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0l40 40-40 40L0 40z' fill='none' stroke='%23C9A24A' stroke-width='0.5' stroke-opacity='0.6'/%3E%3Ccircle cx='40' cy='40' r='8' fill='none' stroke='%23C9A24A' stroke-width='0.5' stroke-opacity='0.8'/%3E%3Cpath d='M40 30c2.5 0 5 2.5 5 5s-2.5 5-5 5-5-2.5-5-5 2.5-5 5-5zm0 14c4.4 0 8-3.6 8-8s-3.6-8-8-8-8 3.6-8 8 3.6 8 8 8z' fill='none' stroke='%23C9A24A' stroke-width='0.5' stroke-opacity='0.5'/%3E%3Cpath d='M0 0h80v80H0z' fill='none'/%3E%3Ccircle cx='0' cy='0' r='3' fill='%23C9A24A' fill-opacity='0.4'/%3E%3Ccircle cx='80' cy='0' r='3' fill='%23C9A24A' fill-opacity='0.4'/%3E%3Ccircle cx='0' cy='80' r='3' fill='%23C9A24A' fill-opacity='0.4'/%3E%3Ccircle cx='80' cy='80' r='3' fill='%23C9A24A' fill-opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />
    </div>
  );
};
