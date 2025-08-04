import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./Layout.tsx";
import Home from "./Home.tsx";
import CrosswordPage from "./components/CrosswordPage.tsx";
import ArchivePage from "./pages/ArchivePage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/archives" element={<ArchivePage />} />
        </Route>
        <Route path="/game/:gameIndex" element={<Layout />}>
          <Route index element={<CrosswordPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
