import ContentArea from "./components/ContentArea";
import ThemeToggle from "./components/ThemeToggle";
import { ThemeProvider } from "./context/ThemeContext";


export default function App() {
return (
<ThemeProvider>
<div className="app-container">
<ThemeToggle />
<ContentArea />
</div>
</ThemeProvider>
);
}