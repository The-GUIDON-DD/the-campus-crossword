import { IoMdPause, IoMdPlay } from "react-icons/io";
import Timer from "./Timer.jsx";
import { useRef, useState, useContext } from "react";
import { CrosswordContext } from "@jaredreisinger/react-crossword";
import { Link } from "react-router";

export default function CrosswordHeader() {
  const [timerOn, setTimer] = useState(true);
  const timerRef = useRef(null);
  const crosswordContext = useContext(CrosswordContext);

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

  function submitCrossword() {
    // TODO: connect to share component
    const guesses = crosswordContext.clues;
    let correct = 0;
    for (const direction of Object.keys(guesses)) {
      for (const clue of guesses[direction]) {
        if (clue.correct) {
          correct += 1;
        }
      }
    }

    console.log("Correct guesses:", correct);
  }

  return (
    <header className="crossword-header flex flex-row justify-between items-stretch w-full mt-5 h-[50px] border-y-1 border-black px-5">
      <section className="timer flex flex-row gap-2 h-full items-center">
        <button onClick={toggleTime}>
          {timerOn ? <IoMdPause /> : <IoMdPlay />}
        </button>
        <Timer ref={timerRef} />
      </section>
      <section className="flex flex-row items-center justify-end gap-8">
        <button onClick={submitCrossword}>Submit</button>
        <Link to="/">
          <p className="text-black font-normal">Exit</p>
        </Link>
      </section>
    </header>
  );
}
