import React from "react";

export default function Button({
  children,
  type = "button",
  bgColor = "bg-blue-600 dark:bg-blue-500",
  textColor = "text-white dark:text-gray-100",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`
        px-4 py-2 rounded-lg font-medium 
        ${bgColor} ${textColor} 
        hover:opacity-90 active:scale-95 
        focus:outline-none focus:ring-2 focus:ring-blue-400 
        disabled:opacity-50 disabled:cursor-not-allowed 
        transition duration-200 
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
