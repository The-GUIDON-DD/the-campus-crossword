import { IoMdPause, IoMdPlay } from "react-icons/io";
import Timer from "./Timer.jsx";
import { Link } from "react-router";
import { getDay } from "../utils/utils.js";

export default function CrosswordHeader({ timerRef, toggleTime, timerOn }) {
  return (
    <>
      <header className="crossword-header flex flex-row justify-between items-stretch w-full mt-5 h-[50px] border-y-1 border-black px-5">
        <section className="timer flex flex-row gap-2 h-full items-center">
          <button onClick={toggleTime}>
            {timerOn ? <IoMdPause /> : <IoMdPlay />}
          </button>
          <Timer ref={timerRef} />
        </section>
        <section className="flex flex-row items-center justify-end gap-8">
          <Link to={`/game/${getDay()}/close`}>
            <p className="text-black font-normal">Submit</p>
          </Link>
          <Link to="/">
            <p className="text-black font-normal">Exit</p>
          </Link>
        </section>
      </header>
    </>
  );
}
