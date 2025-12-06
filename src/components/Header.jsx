import React, { useEffect, useState } from "react";

function Header() {
  const [dark, setDark] = useState(() => {
    const v = localStorage.getItem("theme");
    return v === "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header>
      <h1>Todo Manager</h1>
      <div>
        <button
          className="btn btn-ghost"
          onClick={() => setDark(!dark)}
          aria-label="Toggle theme"
        >
          {dark ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </header>
  );
}

export default Header;