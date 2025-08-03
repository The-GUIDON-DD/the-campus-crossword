import { IoMdPause, IoMdPlay } from "react-icons/io";
import Timer from "./Timer.jsx";
import { useRef, useState } from "react";

export default function CrosswordHeader() {
  const [timerOn, setTimer] = useState(false);
  const [isClearMenuVisible, setClearMenuVisible] = useState(false);
  const [isRevealMenuVisible, setRevealMenuVisible] = useState(false);
  const [isCheckMenuVisible, setCheckMenuVisible] = useState(false);

  const timerRef = useRef(null);

  function toggleClearMenu() {
    if (!isClearMenuVisible) {
      setRevealMenuVisible(false);
      setCheckMenuVisible(false);
    }

    setClearMenuVisible(!isClearMenuVisible);
  }

  function toggleCheckMenu() {
    if (!isCheckMenuVisible) {
      setRevealMenuVisible(false);
      setClearMenuVisible(false);
    }

    setCheckMenuVisible(!isCheckMenuVisible);
  }

  function toggleRevealMenu() {
    if (!isRevealMenuVisible) {
      setClearMenuVisible(false);
      setCheckMenuVisible(false);
    }

    setRevealMenuVisible(!isRevealMenuVisible);
  }

  function toggleTime() {
    if (!timerOn) {
      timerRef.current.startTimer();
      setTimer(true);
    } else {
      timerRef.current.pauseTimer();
      setTimer(false);
    }
  }

  return (
    <header className="crossword-header flex flex-row justify-between items-stretch w-10/12 h-[50px] border-y-1 border-black ">
      <section className="timer flex flex-row gap-2 h-full items-center pl-5">
        <button onClick={toggleTime}>
          {timerOn ? <IoMdPause /> : <IoMdPlay />}
        </button>
        <Timer ref={timerRef} />
      </section>
      <section className="controls flex gap-2">
        <section className="w-20 flex flex-col justify-start items-center gap-0">
          <button
            onClick={toggleRevealMenu}
            className="box-border h-[50px] min-h-full w-fit text-right px-5 py-2 hover:bg-blue-100"
          >
            Reveal
          </button>
          <section
            className={`${!isRevealMenuVisible ? "hidden" : ""} dropdown mt-1 flex flex-col bg-white w-[100px] rounded-sm relative border-gray-400 border-1 shadow-sm`}
          >
            <button className="text-center py-2 px-5 hover:bg-blue-50">
              Letter
            </button>
            <button className="text-center py-2 px-5 hover:bg-blue-50">
              Word
            </button>
            <button className="text-center py-2 px-5 hover:bg-blue-50">
              Board
            </button>
          </section>
        </section>
        <section className="w-20 flex flex-col justify-start items-center gap-0">
          <button
            onClick={toggleCheckMenu}
            className="box-border h-[50px] min-h-full w-fit text-right px-5 py-2 m-0 hover:bg-blue-100"
          >
            Check
          </button>
          <section
            className={`${!isCheckMenuVisible ? "hidden" : ""} dropdown mt-1 flex flex-col bg-white w-[100px] rounded-sm relative border-gray-400 border-1 shadow-sm`}
          >
            <button className="text-center py-2 px-5 hover:bg-blue-50">
              Letter
            </button>
            <button className="text-center py-2 px-5 hover:bg-blue-50">
              Word
            </button>
            <button className="text-center py-2 px-5 hover:bg-blue-50">
              Board
            </button>
          </section>
        </section>
        <section className="w-20 flex flex-col justify-start items-center gap-0">
          <button
            onClick={toggleClearMenu}
            className="box-border h-[50px] min-h-full w-fit text-right px-5 py-2 hover:bg-blue-100"
          >
            Clear
          </button>
          <section
            className={`${!isClearMenuVisible ? "hidden" : ""} dropdown mt-1 flex flex-col bg-white w-[100px] rounded-sm relative border-gray-400 border-1 shadow-sm`}
          >
            <button className="text-center py-2 px-5 hover:bg-blue-50">
              Word
            </button>
            <button className="text-center py-2 px-5 hover:bg-blue-50">
              Board
            </button>
          </section>
        </section>
      </section>
    </header>
  );
}
