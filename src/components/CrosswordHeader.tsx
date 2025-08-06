import { IoMdPause, IoMdPlay } from "react-icons/io";
import Timer from "./Timer.jsx";
import { Link } from "react-router";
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
}: CrosswordHeaderProps) {
  return (
    <>
      <header className="crossword-header flex flex-row justify-between items-stretch w-full mb-8 h-[50px]">
        <section className="timer flex flex-row gap-2 items-center font-bold text-white font-body rounded-3xl bg-[#3A6B9F] px-5 p-3">
          <button onClick={toggleTime}>
            {timerOn ? <IoMdPause /> : <IoMdPlay />}
          </button>
          <Timer ref={timerRef} />
        </section>
        <section>
          <h1 className="font-display font-medium text-3xl text-shadow-lg text-white">
            {`DAY ${dayNumber}: ${theme}`}
          </h1>
        </section>
        <section className="flex flex-row items-center justify-end gap-4 text-white">
          <button className="bg-[#1C4480]/50 p-3 px-5 rounded-3xl font-normal font-body hover:bg-[rgba(28,68,128,0.8)] duration-300 ease-in-out">
            Undo
          </button>
          <Link to={`/game/${getDay()}/close`}>
            <p className="bg-[#1C4480]/50 p-3 px-5 rounded-3xl font-normal font-body hover:bg-[rgba(28,68,128,0.8)] duration-300 ease-in-out">
              Submit
            </p>
          </Link>
          <Link to="/">
            <p className="bg-[#1C4480]/50 p-3 px-6 rounded-3xl font-normal font-body hover:bg-[rgba(28,68,128,0.8)] duration-300 ease-in-out">
              Exit
            </p>
          </Link>
        </section>
      </header>
    </>
  );
}
