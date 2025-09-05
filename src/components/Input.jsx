import React, { useId } from "react";

const Input = React.forwardRef(function Input(
  { label, type = "text", className = "", ...props },
  ref
) {
  const id = useId();
  return (
    <div className="w-full">
      {label && (
        <label
          className="inline-block mb-1 pl-1 text-gray-700 dark:text-gray-200"
          htmlFor={id}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        ref={ref}
        id={id}
        className={`px-3 py-2 rounded-lg 
          bg-white dark:bg-gray-900 
          text-black dark:text-gray-100 
          outline-none border border-gray-300 dark:border-gray-600 
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
          duration-200 w-full ${className}`}
        {...props}
      />
    </div>
  );
});

export default Input;
