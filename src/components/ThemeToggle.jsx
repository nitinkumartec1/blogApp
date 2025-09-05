import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-3 py-1 rounded-xl text-sm font-medium 
                 bg-gray-200 dark:bg-gray-700 
                 text-gray-800 dark:text-gray-200 
                 hover:opacity-80 transition"
    >
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
