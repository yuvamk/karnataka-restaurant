import React from "react";

interface DecorativeProps {
  className?: string;
  color?: string;
}

export const GoldDivider: React.FC<DecorativeProps> = ({
  className = "",
  color = "#C9A24A", // Antique Gold
}) => {
  return (
    <div className={`flex items-center justify-center my-6 select-none ${className}`}>
      <div className="h-[1px] w-20 sm:w-32 bg-gradient-to-r from-transparent to-[var(--gold-col)]" style={{ "--gold-col": color } as React.CSSProperties} />
      <svg
        width="48"
        height="24"
        viewBox="0 0 48 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mx-3"
      >
        <path
          d="M24 2C21 8 16 12 12 12C16 12 21 16 24 22C27 16 32 12 36 12C32 12 27 8 24 2Z"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="12" r="3" fill={color} />
        <circle cx="10" cy="12" r="2" fill={color} opacity="0.6" />
        <circle cx="38" cy="12" r="2" fill={color} opacity="0.6" />
        <circle cx="4" cy="12" r="1" fill={color} opacity="0.3" />
        <circle cx="44" cy="12" r="1" fill={color} opacity="0.3" />
      </svg>
      <div className="h-[1px] w-20 sm:w-32 bg-gradient-to-l from-transparent to-[var(--gold-col)]" style={{ "--gold-col": color } as React.CSSProperties} />
    </div>
  );
};

export const OctagonalFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
}> = ({ children, className = "", borderColor = "rgba(201, 162, 74, 0.35)" }) => {
  return (
    <div className={`relative p-1 ${className}`}>
      {/* Outer Clip-Path Border */}
      <div 
        className="absolute inset-0 bg-transparent pointer-events-none"
        style={{
          border: `1px solid ${borderColor}`,
          clipPath: "polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)"
        }}
      />
      {/* Inner Clip-Path Border */}
      <div 
        className="absolute inset-[3px] bg-transparent pointer-events-none"
        style={{
          border: `1px solid ${borderColor}`,
          opacity: 0.5,
          clipPath: "polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)"
        }}
      />
      {/* Content wrapper with matching clip path */}
      <div 
        className="relative z-10 w-full h-full overflow-hidden"
        style={{
          clipPath: "polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)"
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const PaisleyMotif: React.FC<DecorativeProps> = ({
  className = "",
  color = "#C9A24A",
}) => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M16 30C13 30 7 28 5 22C3 16 6 12 10 9C13 6.5 15 4 15 2C15 2 16 6.5 18 9C22 12 25 16 23 22C21 28 19 30 16 30Z"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M16 26C14.5 26 11 25 10 21C9 17 11 14 13 12C14.5 10.5 15 8 15 7C15 7 15.5 10.5 17 12C19 14 21 17 20 21C19 25 17.5 26 16 26Z"
        fill={color}
        opacity="0.3"
      />
      <circle cx="16" cy="18" r="2" fill={color} />
    </svg>
  );
};
