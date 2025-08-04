import { useParams } from "react-router";
import { useRef } from "react";
import data from "../data/crosswords.json";
import CrosswordComponent from "./CrosswordComponent";
import {
  CrosswordProvider,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";
import CrosswordHeader from "./CrosswordHeader";

function CrosswordPage() {
  const crosswordRef = useRef(null);
  const { gameIndex } = useParams();

  const index = parseInt(gameIndex || "", 10);

  const isValid = !isNaN(index) && index >= 0 && index < data.length;

  if (!isValid) {
    return (
      <div className="p-10 text-center text-2xl text-red-500">
        Game not found.
      </div>
    );
  }

  const game = data[index].crossword;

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
        <section className="w-10/12">
          <CrosswordHeader />
          <CrosswordComponent crosswordData={game} />
        </section>
      </CrosswordProvider>
    </ThemeProvider>
  );
}

export default CrosswordPage;
