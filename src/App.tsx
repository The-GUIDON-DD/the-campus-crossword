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
        <main className="max-w-[50vh] w-full lg:w-2/3 p-10 md:pr-5 md:max-w-[75vh]">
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
        <CrosswordProvider data={data[0].crossword}>
          <aside className="w-1/3 text-left p-10 hidden md:block">
            <DirectionClues direction="across" />
            <DirectionClues direction="down" />
          </aside>
          <div className="absolute top-0 w-dvw h-5 bg-red-500">test</div>
        </CrosswordProvider>
      </div>
    </>
  );
}

export default App;
