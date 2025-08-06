import { useParams } from "react-router";
import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import CrosswordComponent from "./CrosswordComponent";
import { ThemeProvider } from "@jaredreisinger/react-crossword";
import CrosswordHeader from "./CrosswordHeader";
import PausedModal from "./PausedModal";
import { Link } from "react-router";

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
      <section className="place-self-start">
        <Link to="/">
          <section className="flex flex-row ml-10 mt-10 mb-0">
            <img className="m-2" src="/assets/IconLight.svg"></img>
            <section className="flex flex-col justify-center align-items-center text-white">
              <h3 className="font-display font-medium text-2xl m-0">
                BLUE LINGO
              </h3>
              <h4 className="font-display font-medium text-xl m-0">
                The Campus Crossword
              </h4>
            </section>
          </section>
        </Link>
      </section>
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
