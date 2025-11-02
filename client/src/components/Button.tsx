import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "default" | "icon" | "secondary";
  disabled?: boolean;
  isLoading?: boolean;
}

export const Loader = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 50 50"
      className={`spinner ${className}`}
    >
      <circle
        cx="25"
        cy="25"
        r="20"
        stroke="gray"
        strokeWidth="5"
        fill="none"
      />
      <circle
        cx="25"
        cy="25"
        r="20"
        stroke="white"
        strokeWidth="5"
        fill="none"
        strokeDasharray="125.6"
        strokeDashoffset="125.6"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="125.6"
          to="0"
          dur="1s"
          keyTimes="0;1"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
};

const Button: React.FC<ButtonProps> = ({
  children,
  className,
  onClick,
  type = "button",
  variant = "default",
  disabled = false,
  isLoading,
}) => {
  const baseStyles =
    "flex items-center justify-center font-medium h-[48px] text-base transition duration-200 ease-in-out";
  const variantStyles = {
    default:
      "bg-gray-200 border border-gray-200 text-black rounded-full hover:bg-[#004add] hover:text-white w-full",
    secondary:
      "bg-[#EFEEEB] border border-[#EFEEEB] text-nautral400 rounded-full w-full",
    icon: "bg-white border border-[#DDDDD8] w-full rounded-xl",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      } ${className}`}
    >
      {isLoading ? <Loader className="w-5 h-5" /> : children}
    </button>
  );
};
export default Button;
