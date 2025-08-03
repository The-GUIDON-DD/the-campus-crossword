import { useParams } from "react-router";
import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import Timer from "./Timer.jsx";
import {
  CrosswordGrid,
  DirectionClues,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";

function CrosswordComponent() {
  const crosswordRef = useRef(null);
  const game = data[0].crossword;
  return (
    <>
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
    </>
  );
}

export default CrosswordComponent;
