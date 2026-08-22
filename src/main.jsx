import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { LanguageProvider } from "./context/LanguageContext";
import { AppSettingsProvider } from "./context/AppSettingsContext";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <AppSettingsProvider>
        <App />
      </AppSettingsProvider>
    </LanguageProvider>
  </React.StrictMode>
);