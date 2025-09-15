import React from "react";

interface FancyOrangeButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
}

const FancyOrangeButton: React.FC<FancyOrangeButtonProps> = ({
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative
        overflow-hidden
        bg-gradient-to-r from-fancy-orange-500 to-fancy-orange-600
        text-white
        font-semibold
        py-3 px-6
        rounded-lg
        shadow-fancy-orange-lg
        hover:shadow-fancy-orange-xl
        transform hover:-translate-y-0.5
        transition-all duration-300
        ease-in-out
        focus:outline-none
        focus:ring-2
        focus:ring-fancy-orange-300
        focus:ring-opacity-50
        active:translate-y-0
        active:shadow-fancy-orange
        disabled:opacity-50
        disabled:cursor-not-allowed
        fade-in-up
        ${className}
      `}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 bg-gradient-to-r from-fancy-orange-400 to-fancy-orange-500 opacity-0 hover:opacity-20 transition-opacity duration-300"></span>
    </button>
  );
};

export default FancyOrangeButton;