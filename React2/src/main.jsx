import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Page1 from "./Components/Page1.jsx";
import Page2 from "./Components/Page2.jsx";
import Page3 from "./Components/Page3.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
