import React from "react";

function Logo({ width = "120px" }) {
  return (
    <div
      className="font-extrabold text-2xl tracking-wide text-gray-800 dark:text-gray-100"
      style={{ width }}
    >
      Blog<span className="text-blue-500">App</span>
    </div>
  );
}

export default Logo;
