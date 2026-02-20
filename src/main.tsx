import React from "react";
import ReactDOM from "react-dom/client";
// In modern environments with ESM (ECMAScript Modules) and bundlers like Vite,
// including the explicit extension (.tsx) helps the IDE and transpiler
// resolve the module correctly without ambiguities.
import { App } from "./app/App.tsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
