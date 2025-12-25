import { useEffect, useState } from "react";

export default function DarkModeToggle() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      style={{
        border: "none",
        background: "transparent",
        fontSize: "18px",
        cursor: "pointer"
      }}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
