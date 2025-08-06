import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./Layout.tsx";
import Home from "./Home.tsx";
import CrosswordPage from "./components/CrosswordPage.tsx";
import ArchivePage from "./pages/ArchivePage.tsx";
import ClosingLayout from "./ClosingLayout.tsx";
import CloseShare from "./components/ClosingPage.tsx";
import CrosswordLayout from "./CrosswordLayout.tsx";
import InstructionPage from "./pages/InstructionPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="archives" element={<ArchivePage />} />
          <Route path="instructions" element={<InstructionPage />} />
        </Route>
        <Route path="game/:gameIndex" element={<CrosswordLayout />}>
          <Route index element={<CrosswordPage />} />
        </Route>
        <Route path="game/:gameIndex/close" element={<CrosswordLayout />}>
          <Route index element={<CloseShare />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
