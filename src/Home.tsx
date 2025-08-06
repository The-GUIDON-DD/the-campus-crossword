import { useState } from "react";
import { Link } from "react-router";
import CrosswordInstructions from "./components/CrosswordInstructions";
import { getDay } from "./utils/utils";

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  return (
    <>
      <section className="size-full flex justify-end items-center">
        <section className="h-full w-7/12 flex flex-col items-center justify-center text-white text-center">
          <h1 className="uppercase font-display text-9xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-bold">
            BLUE-LINGO
          </h1>
          <h2 className="capitalize font-display text-5xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-semibold">
            The Campus Crossword
          </h2>
          <section className="mt-5 w-8/12 flex flex-col items-center gap-4 text-center font-footer text-shadow-[0_2px_15px_rgba(8,25,63,0.3)]">
            <p>Hey Ateneans!</p>
            <p>
              Adapting to a diverse environment while catching up with school
              lingo can be one of the most challenging parts of college life.
              Refresh and learn your campus ABCs through Vantage Magazine’s
              crossword puzzles, curated for and about the Ateneo.
            </p>
            <p>
              Freshman or not, challenge and ask yourself:&ensp;
              <strong>how well do you really know our Blue-lingo?</strong>
            </p>
          </section>
          <section className="w-5/12 mt-5 flex flex-wrap justify-center font-footer gap-y-5 gap-x-2">
            <p className="px-7 py-2 rounded-full bg-[rgba(28,68,128,0.5)] hover:bg-[rgba(28,68,128,0.8)] shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] duration-300 ease-in-out cursor-pointer backdrop-blur-sm">
              Play Today's Crossword
            </p>
            <p className="px-7 py-2 rounded-full border-white border bg-transparent shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] cursor-pointer">
              See All Games
            </p>
            <p className="px-7 py-2 rounded-full border-white border bg-transparent shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] cursor-pointer">
              How To Play
            </p>
          </section>
        </section>
      </section>
      {showModal && (
        <CrosswordInstructions onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
