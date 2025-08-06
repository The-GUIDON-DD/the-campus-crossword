import { useParams } from "react-router";
import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import CrosswordComponent from "./CrosswordComponent";
import { ThemeProvider } from "@jaredreisinger/react-crossword";
import CrosswordHeader from "./CrosswordHeader";
import PausedModal from "./PausedModal";

function CrosswordPage() {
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

  return (
    <>
      <section className="m-20 mx-5 rounded-3xl bg-[#99A7B0]/30 backdrop-blur-xs">
        {!timerOn && <PausedModal startTimer={toggleTime} />}
        <ThemeProvider
          theme={{
            allowNonSquare: true,
            gridBackground: "rgba(0, 0, 0, 0.15)",
            cellBackground: "white",
            cellBorder: "#444444",
            textColor: "#444444",
            numberColor: "#444444",
            focusBackground: "#3A6B9F",
            highlightBackground: "#A1ADBE",
          }}
        >
          <section className="w-full px-18">
            <CrosswordHeader
              timerRef={timerRef}
              timerOn={timerOn}
              toggleTime={toggleTime}
            />
            <CrosswordComponent />
          </section>
        </ThemeProvider>
      </section>
    </>
  );
}

export default CrosswordPage;
