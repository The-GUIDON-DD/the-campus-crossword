import { useParams } from "react-router";
import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import Timer from "./Timer.jsx";
import {
  Clue,
  CrosswordGrid,
  CrosswordProvider,
  DirectionClues,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";

// function formatDate(month: string, day: string, year: string): string {
//   const formattedMonth = month.charAt(0).toUpperCase() + month.slice(1).toLowerCase();
//   return `${formattedMonth} ${parseInt(day)}, ${year}`;
// }

function CrosswordComponent() {
  // const { year, month, day } = useParams();

  // const slugDate = formatDate(month || "", day || "", year || "");
  // const game = data.find(entry => entry.date === slugDate);
  // if (!game) {
  //   return <p className="p-2">Crossword not found for {slugDate}.</p>;
  // }

  const crosswordRef = useRef(null);
  const game = data[0].crossword;
  return (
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
      <CrosswordProvider data={game} ref={crosswordRef}>
        <main className="w-auto p-10 pr-5 h-full flex justify-start">
          <div className="w-150 ">
            <Timer />
            <CrosswordGrid />
          </div>
        </main>
        <aside className="w-1/2 text-left p-10 h-full flex flex-row">
          <div className="flex flex-col">
            <h2 className="font-bold pl-5 text-2xl mb-1">Across</h2>
            <DirectionClues direction="across" />
          </div>
          <div className="flex flex-col">
            <h2 className="font-bold pl-5 text-2xl mb-1">Down</h2>
            <DirectionClues direction="down" />
          </div>
        </aside>
      </CrosswordProvider>
    </ThemeProvider>
  );
}

export default CrosswordComponent;
