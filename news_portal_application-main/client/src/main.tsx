import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./components/ui/calendar-override.css";
import "./components/ui/scrollbar-utils.css";

createRoot(document.getElementById("root")!).render(<App />);
