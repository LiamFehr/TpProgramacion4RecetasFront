import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import App from "./App.jsx";
import { RecetasProvider } from "./contexts/RecetasContext.jsx";
import theme from "./theme.js";

// Roboto (tipografía Material)
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <RecetasProvider>
          <App />
        </RecetasProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
