import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";


export default function ThemeToggle() {
const { toggleTheme } = useContext(ThemeContext);


return (
<button className="toggle-btn" onClick={toggleTheme}>
Toggle Theme
</button>
);
}