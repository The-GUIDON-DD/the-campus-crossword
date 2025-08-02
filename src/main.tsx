import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./Layout.tsx";
import Home from "./Home.tsx";
import CrosswordComponent from "./components/CrosswordComponent.tsx";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  //   <BrowserRouter>
  //     <Routes>
  //       <Route path="/" element={<Layout />}>
  //         <Route index element={<Home />} />
  //       </Route>
  //     </Routes>
  //   </BrowserRouter>
  // </StrictMode>,

  <CrosswordComponent></CrosswordComponent>,
);
