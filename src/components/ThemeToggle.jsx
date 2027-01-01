import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

// NO PROPS: this component reads "theme" and "toggleTheme" from CONTEXT.
// The theme STATE still lives in App. Context just delivers it here, so App
// doesn't have to pass it down by hand.
// Compare with Greeting.jsx, which gets its data as a prop.
function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {theme === "light" ? "🌙 Dark mode" : "☀️ Light mode"}
    </button>
  );
}

export default ThemeToggle;
