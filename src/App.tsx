import { useRef, useState } from "react";
import reactLogo from "./assets/react.svg";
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
      <button
        onClick={() => {
          crosswordRef.current.fillAllAnswers();
        }}
      >
        Fill Crossword
      </button>
      <ThemeProvider
        theme={{
          allowNonSquare: true,
        }}
      >
        <CrosswordProvider data={data[0].crossword} ref={crosswordRef}>
          <CrosswordGrid />
        </CrosswordProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
