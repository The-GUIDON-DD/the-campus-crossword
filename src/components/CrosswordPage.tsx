import { useParams } from "react-router";
import { useRef, useState } from "react";
import data from "../data/crosswords.json";
import CrosswordComponent from "./CrosswordComponent";
import { ThemeProvider } from "@jaredreisinger/react-crossword";
import CrosswordHeader from "./CrosswordHeader";
import PausedModal from "./PausedModal";
import { Link } from "react-router";
import type { RefObject } from "react";
import ExitModal from "./ExitModal";

function CrosswordPage() {
  const timerRef = useRef<any>(null);
  const [timerOn, setTimer] = useState(true);
  const [exitVisible, setExitVisible] = useState(false);
  const [pausedVisible, setPausedVisible] = useState(false);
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
      <div className="w-full h-full flex flex-col gap-0">
        <main className="text-black w-full flex flex-col items-center grow">
          <section className="flex flex-row flex-wrap w-full px-20 items-center justify-center md:justify-between">
            <Link to="/">
              <section className="flex flex-row">
                <img
                  className="m-2 drop-shadow-lg h-20"
                  src="/assets/IconLight.svg"
                ></img>
              </section>
            </Link>
            <Link to="/archives">
              <p className="px-7 py-2 rounded-full border-white border bg-transparent shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] duration-300 ease-in-out hover:bg-[rgba(146,146,146,0.7)] hover:text-white font-footer text-center">
                See All Games
              </p>
            </Link>
          </section>
          <section className="m-5 w-11/12 sm:w-10/12 rounded-3xl bg-[#99A7B0]/30 backdrop-blur-sm shadow-[0_4px_12px_0_rgba(0,0,0,0.2)]">
            {pausedVisible && !exitVisible && (
              <PausedModal
                startTimer={() => {
                  toggleTime();
                  setPausedVisible(false);
                }}
              />
            )}
            {exitVisible && !pausedVisible && (
              <ExitModal
                hideExitModal={() => {
                  toggleTime();
                  setExitVisible(false);
                }}
              />
            )}
            <ThemeProvider
              theme={{
                allowNonSquare: true,
                gridBackground: "rgba(28, 68, 128, 0.15)",
                cellBackground: "rgba(28,68,128,0.1)",
                cellBorder: "#444444",
                textColor: "white",
                numberColor: "#444444",
                focusBackground: "#3A6B9F",
                highlightBackground: "rgba(28,68,128,0.7)",
              }}
            >
              <section className="w-full p-2 sm:p-10">
                <CrosswordHeader
                  timerRef={timerRef}
                  timerOn={timerOn}
                  toggleTime={() => {
                    setPausedVisible(true);
                    toggleTime();
                  }}
                  dayNumber={index + 1}
                  theme={data[index].theme}
                  showExitModal={() => {
                    toggleTime();
                    setExitVisible(true);
                  }}
                />
                <CrosswordComponent day={gameIndex} />
              </section>
            </ThemeProvider>
          </section>
        </main>
        <footer className="hidden lg:flex items-center grow-0 pl-4 w-screen h-8 py-2 bg-[rgba(19,62,128,0.6)] backdrop-blur-xs">
          <p className="text-white text-center w-full font-footer font-normal">
            Written by <strong>Bree Bernabe</strong> and{" "}
            <strong>Alekxie Castaños</strong>, Designed by{" "}
            <strong>Shami Sawalha</strong>, Developed by{" "}
            <strong>Paige Carbonell</strong>, <strong>Cheska Huang</strong>,{" "}
            <strong>Waleed Lugod</strong>, and <strong>Abby Montayre</strong>
          </p>
        </footer>
      </div>
    </>
  );
}

export default CrosswordPage;
