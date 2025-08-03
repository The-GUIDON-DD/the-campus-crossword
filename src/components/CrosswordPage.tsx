import { useParams } from "react-router";
import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import CrosswordComponent from "./CrosswordComponent";
import {
  CrosswordProvider,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";

function CrosswordPage() {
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
        <CrosswordComponent />
      </CrosswordProvider>
    </ThemeProvider>
  );
}

export default CrosswordPage;
