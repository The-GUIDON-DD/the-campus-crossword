import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import "./CrosswordComponent.css";

import {
  CrosswordGrid,
  CrosswordProvider,
  DirectionClues,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";

function CrosswordComponent() {
  const crosswordRef = useRef(null);

  return (
    <>
      {/* <button onClick={() => { crosswordRef.current.fillAllAnswers() }}>Fill Crossword</button> */}
      <main className="w-2/3 p-10 pr-5">
        <ThemeProvider
          theme={{
            allowNonSquare: true,
            gridBackground: "#white",
            cellBackground: "white",
            cellBorder: "#444444",
            textColor: "#444444",
            numberColor: "#444444",
            focusBackground: "#D988CA",
            highlightBackground: "#F9DDF4",
          }}
        >
          <CrosswordProvider data={data[0].crossword} ref={crosswordRef}>
            <CrosswordGrid />
          </CrosswordProvider>
        </ThemeProvider>
      </main>
      <aside className="w-1/3 text-left p-10">
        <CrosswordProvider data={data[0].crossword} ref={crosswordRef}>
          <DirectionClues direction="across" />
          <DirectionClues direction="down" />
        </CrosswordProvider>
      </aside>
    </>
  );
}

export default CrosswordComponent;
