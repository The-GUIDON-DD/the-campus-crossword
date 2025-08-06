import { IoMdPause, IoMdPlay } from "react-icons/io";
import Timer from "./Timer.jsx";
import { Link } from "react-router";
import { getDay } from "../utils/utils.js";

export default function CrosswordHeader({ timerRef, toggleTime, timerOn }) {
  return (
    <>
      <header className="crossword-header flex flex-row justify-between items-stretch w-full mb-8 h-[50px]">
        <section className="timer flex flex-row gap-2 items-center text-white rounded-3xl bg-[#3A6B9F] p-3">
          <button onClick={toggleTime}>
            {timerOn ? <IoMdPause /> : <IoMdPlay />}
          </button>
          <Timer ref={timerRef} />
        </section>
        <section>
          <h1 className="font-display font-medium text-3xl text-white">
            DAY 1: Leveling the Academic Field{" "}
          </h1>
        </section>
        <section className="flex flex-row items-center justify-end gap-8 text-white">
          <Link to={`/game/${getDay()}/close`}>
            <p className="bg-[#1C4480]/50 p-3 px-5 rounded-3xl font-normal">
              Submit
            </p>
          </Link>
          <Link to="/">
            <p className="bg-[#1C4480]/50 p-3 px-6 rounded-3xl font-normal">
              Exit
            </p>
          </Link>
        </section>
      </header>
    </>
  );
}
