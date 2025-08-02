import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import "./CrosswordComponent.css";
import ClueDisplay from "./ClueDisplay";

import {
  Clue,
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
      <main className="w-auto p-10 pr-5 h-full">
        <ClueDisplay></ClueDisplay>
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
            <div className="w-150">
              <CrosswordGrid />
            </div>
          </CrosswordProvider>
        </ThemeProvider>
      </main>
      <aside className="w-1/2 text-left p-10 h-full">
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
