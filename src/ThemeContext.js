import { createContext } from "react";

// CONTEXT: a way to share a value with ANY component below the provider,
// without passing it down through every level as props ("prop drilling").
//
// App.jsx provides the value: <ThemeContext value={{ theme, toggleTheme }}>
// Any child reads it:        const { theme } = useContext(ThemeContext);
export const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});
