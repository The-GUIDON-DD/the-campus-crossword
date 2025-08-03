import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./Layout.tsx";
import Home from "./Home.tsx";
import Instructions from "./components/CrosswordInstructions.tsx";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  //   <BrowserRouter>
  //     <Routes>
  //       <Route path="/" element={<Layout />}>
  //         <Route index element={<Home />} />
  //       </Route>
  //       <Route path="/instructions" element={<Layout />}>
  //         <Route index element={<Instructions />} />
  //       </Route>
  //     </Routes>
  //   </BrowserRouter>
  // </StrictMode>,
  <Instructions></Instructions>,
);
