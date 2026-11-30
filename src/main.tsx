import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import ThemeRegistry from "@/components/themeRegistry";
import { SettingsProvider } from "@/context/SettingsProvider";
import { StudentsProvider } from "@/context/StudentsProvider";
import { SearchProvider } from "@/components/SearchProvider";
import App from "./App";
import "./index.css";
import "@/styles/layout.css";
import "@/styles/sidebar.css";
import "@/styles/navbar.css";
import "@/styles/dashboard.css";
import "@/styles/students.css";
import "@/styles/settings.css";
import "@/styles/notFound.css";
import "@/styles/studentDetail.css";
import { AuthProvider } from "./context/AuthProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeRegistry>
        <SettingsProvider>
          <AuthProvider>
            <StudentsProvider>
              <SearchProvider>
                <App />
              </SearchProvider>
            </StudentsProvider>
          </AuthProvider>
        </SettingsProvider>
      </ThemeRegistry>
    </BrowserRouter>
  </StrictMode>,
);
