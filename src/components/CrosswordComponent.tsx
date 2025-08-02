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
      <main className="w-1/2 p-10 pr-5">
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
      <aside className="w-1/2 text-left p-10">
        <CrosswordProvider data={data[0].crossword} ref={crosswordRef}>
          <h2 className="font-bold pl-5 text-2xl">Across</h2>
          <DirectionClues direction="across" />
          <h2 className="font-bold pl-5 text-2xl">Down</h2>
          <DirectionClues direction="down" />
        </CrosswordProvider>
      </aside>
    </>
  );
}

export default CrosswordComponent;
