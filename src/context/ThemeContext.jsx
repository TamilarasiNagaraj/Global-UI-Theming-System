import { createContext, useState, useMemo } from "react";


export const ThemeContext = createContext({ theme: "light", toggleTheme: () => {} });


export function ThemeProvider({ children }) {
const [theme, setTheme] = useState("light");


const toggleTheme = () => {
setTheme(prev => (prev === "light" ? "dark" : "light"));
};


// Optimization using useMemo
const themeContextValue = useMemo(() => ({ theme, toggleTheme }), [theme]);


return (
<ThemeContext.Provider value={themeContextValue}>
{children}
</ThemeContext.Provider>
);
}