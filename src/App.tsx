import { useRef, useState } from "react";
import data from "./data/crosswords.json";
import "./App.css";

import {
  CrosswordGrid,
  CrosswordProvider,
  DirectionClues,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";

function App() {
  const crosswordRef = useRef(null);

  return (
    <>
      {/* <button onClick={() => { crosswordRef.current.fillAllAnswers() }}>Fill Crossword</button> */}
      <div className="w-full flex justify-center">
        <main className="max-w-[50dvh] w-full lg:w-2/3 p-10 md:pr-5 md:max-w-[75dvh]">
          <ThemeProvider
            theme={{
              allowNonSquare: true,
              gridBackground: "#444444",
              cellBackground: "#FFFFFF",
              cellBorder: "#444444",
              textColor: "#444444",
              numberColor: "#444444",
              focusBackground: "#f00",
              highlightBackground: "#",
            }}
          >
            <CrosswordProvider data={data[0].crossword} ref={crosswordRef}>
              <CrosswordGrid />
            </CrosswordProvider>
          </ThemeProvider>
        </main>
        <aside className="w-1/3 text-left p-10 hidden md:block">
          <CrosswordProvider data={data[0].crossword}>
            <DirectionClues direction="across" />
            <DirectionClues direction="down" />
          </CrosswordProvider>
        </aside>
      </div>
    </>
  );
}

export default App;
