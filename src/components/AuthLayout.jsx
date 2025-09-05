import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Protected({ children, authentication = true }) {
  const navigate = useNavigate();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    // Redirect logic
    if (authentication && !authStatus) {
      navigate("/login", { replace: true });
    } else if (!authentication && authStatus) {
      navigate("/", { replace: true });
    }

    setCheckingAuth(false);
  }, [authStatus, navigate, authentication]);

  if (checkingAuth) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
        <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-200 animate-pulse">
          Loading...
        </h1>
      </div>
    );
  }

  return <>{children}</>;
}
