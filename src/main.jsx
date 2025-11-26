import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./router/App.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Added BrowserRouter to enable routing in the app */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
