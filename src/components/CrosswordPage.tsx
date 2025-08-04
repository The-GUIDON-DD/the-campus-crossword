import { useParams } from "react-router";
import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import CrosswordComponent from "./CrosswordComponent";
import {
  CrosswordProvider,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";
import CrosswordHeader from "./CrosswordHeader";
import PausedModal from "./PausedModal";

function CrosswordPage() {
  const crosswordRef = useRef(null);
  const timerRef = useRef(null);
  const [timerOn, setTimer] = useState(true);
  const { gameIndex } = useParams();

  function toggleTime() {
    if (!(timerRef && timerRef.current)) {
      throw Error("CrosswordHeader: Timer is not defined.");
    }
    if (
      !("startTimer" in timerRef.current && "pauseTimer" in timerRef.current)
    ) {
      throw Error(
        "CrosswordHeader: Timer does not have start and pause functions available.",
      );
    }

    if (!timerOn) {
      timerRef.current.startTimer();
      setTimer(true);
    } else {
      timerRef.current.pauseTimer();
      setTimer(false);
    }
  }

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
    <>
      {!timerOn && <PausedModal startTimer={toggleTime} />}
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
          <section className="w-full px-18">
            <CrosswordHeader
              timerRef={timerRef}
              timerOn={timerOn}
              toggleTime={toggleTime}
            />
            <CrosswordComponent crosswordData={game} />
          </section>
        </CrosswordProvider>
      </ThemeProvider>
    </>
  );
}

export default CrosswordPage;
