import { IoMdPause, IoMdPlay } from "react-icons/io";
import Timer from "./Timer.jsx";
import { Link, useNavigate } from "react-router";
import { getDay } from "../utils/utils.js";
import type { RefObject } from "react";

interface CrosswordHeaderProps {
  timerRef: RefObject<any>;
  toggleTime: () => void;
  timerOn: boolean;
  dayNumber: number;
  theme: string;
}

export default function CrosswordHeader({
  timerRef,
  toggleTime,
  timerOn,
  dayNumber,
  theme,
  showExitModal,
}: CrosswordHeaderProps) {
  const navigate = useNavigate();

  function submitGame() {
    timerRef.current.pauseTimer();
    navigate(`/game/${dayNumber - 1}/close`);
  }

  return (
    <>
      <header className="crossword-header flex flex-col lg:flex-row justify-between items-center w-full lg:p-0 lg:mb-8 gap-x-4 gap-2-y mb-4">
        <section className="timer flex flex-row gap-2 w-25 justify-center items-center font-bold text-white font-body rounded-3xl bg-[#3A6B9F] px-5 py-2">
          <button onClick={toggleTime}>
            {timerOn ? <IoMdPause /> : <IoMdPlay />}
          </button>
          <Timer ref={timerRef} />
        </section>
        <section>
          <h1 className="font-display font-medium text-xl lg:text-3xl text-shadow-lg text-white text-center">
            {`DAY ${dayNumber}: ${theme}`}
          </h1>
        </section>
        <section className="flex-row items-center justify-end gap-4 text-white hidden lg:flex">
          <button
            onClick={submitGame}
            className="bg-[#1C4480]/50 py-2 px-5 rounded-3xl font-normal font-body hover:bg-[rgba(28,68,128,0.8)] duration-300 ease-in-out"
          >
            Submit
          </button>
          <button
            onClick={showExitModal}
            className="px-7 py-2 rounded-full border-white border bg-transparent  hover:text-white hover:bg-[rgba(146,146,146,0.7)] hover:border-white duration-300 ease-in-out backdrop-blur-md font-body"
          >
            Exit
          </button>
        </section>
      </header>
    </>
  );
}
