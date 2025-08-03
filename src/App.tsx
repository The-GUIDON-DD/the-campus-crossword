import { useRef, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import data from "./data/crosswords.json";
import "./App.css";

import {
  CrosswordGrid,
  CrosswordProvider,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";

function App() {
  const crosswordRef = useRef(null);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
    </>
  );
}

export default App;
