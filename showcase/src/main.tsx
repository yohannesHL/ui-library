import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@yohanneshl/ui-library/styles/globals.css";
import "./styles.css";
import { App } from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Could not find the example app root element.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
