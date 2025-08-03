import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import "./CrosswordComponent.css";

import {
  Clue,
  CrosswordGrid,
  CrosswordProvider,
  DirectionClues,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";

function CrosswordComponent() {
  const crosswordRef = useRef(null);
  const currentGame = data[0].crossword;
  return (
    <>
      {/* <button onClick={() => { crosswordRef.current.fillAllAnswers() }}>Fill Crossword</button> */}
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
        <CrosswordProvider data={currentGame} ref={crosswordRef}>
          <main className="w-auto p-10 pr-5 h-full flex">
            <div className="w-150">
              <CrosswordGrid />
            </div>
          </main>
          <aside className="w-1/2 text-left p-10 h-full flex flex-row">
            {/* Across section */}
            <div className="flex flex-col">
              <h2 className="font-bold pl-5 text-2xl mb-2">Across</h2>
              <DirectionClues direction="across" />
            </div>

            {/* Down section */}
            <div className="flex flex-col">
              <h2 className="font-bold pl-2 text-2xl mb-2">Down</h2>
              <DirectionClues direction="down" />
            </div>
          </aside>
        </CrosswordProvider>
      </ThemeProvider>
    </>
  );
}

export default CrosswordComponent;
