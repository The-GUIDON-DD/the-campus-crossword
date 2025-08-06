import { useParams } from "react-router";
import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import CrosswordComponent from "./CrosswordComponent";
import { ThemeProvider } from "@jaredreisinger/react-crossword";
import CrosswordHeader from "./CrosswordHeader";
import PausedModal from "./PausedModal";
import { Link } from "react-router";
import type { RefObject } from "react";

function CrosswordPage() {
  const timerRef = useRef<any>(null);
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
      <section className="flex flex-row w-full px-20 py-10 pb-0 items-center justify-between">
        <Link to="/">
          <section className="flex flex-row">
            <img
              className="m-2 drop-shadow-lg"
              src="/assets/IconLight.svg"
            ></img>
            <section className="flex flex-col justify-center align-items-center text-white">
              <h3 className="font-display font-medium text-2xl drop-shadow-lg m-0">
                BLUE LINGO
              </h3>
              <h4 className="font-display font-medium text-xl drop-shadow-lg m-0">
                The Campus Crossword
              </h4>
            </section>
          </section>
        </Link>
        <Link to="/archives">
          <p className="px-7 py-2 rounded-full border-white border bg-transparent shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] hover:text-white font-footer">
            See All Games
          </p>
        </Link>
      </section>
      <section className="m-5 w-10/12 rounded-3xl bg-[#99A7B0]/30 backdrop-blur-sm shadow-[0_4px_12px_0_rgba(0,0,0,0.2)]">
        {!timerOn && <PausedModal startTimer={toggleTime} />}
        <ThemeProvider
          theme={{
            allowNonSquare: true,
            gridBackground: "rgba(0, 0, 0, 0.15)",
            cellBackground: "rgba(28,68,128,0.2)",
            cellBorder: "#444444",
            textColor: "white",
            numberColor: "#444444",
            focusBackground: "#3A6B9F",
            highlightBackground: "rgba(28,68,128,0.5)",
          }}
        >
          <section className="w-full p-10">
            <CrosswordHeader
              timerRef={timerRef}
              timerOn={timerOn}
              toggleTime={toggleTime}
              dayNumber={index + 1}
              theme={data[index].theme}
            />
            <CrosswordComponent />
          </section>
        </ThemeProvider>
      </section>
    </>
  );
}

export default CrosswordPage;
