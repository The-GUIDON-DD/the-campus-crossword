import { useState } from "react";
import { Link } from "react-router";
import CrosswordInstructions from "./components/CrosswordInstructions";
import { getDay } from "./utils/utils";

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  return (
    <>
      <section className="size-full flex flex-col px-25 py-2 items-center justify-center">
        <img className="w-0.8 mb-5" src="/assets/Logo.svg" alt="" />
        <img className="w-0.8" src="/assets/title.svg" alt="" />
        <section className="flex flex-col text-center w-lg gap-4">
          <p>Hey Ateneans!</p>
          <p>
            Adapting to a diverse environment while catching up with school
            lingo can be one of the most challenging parts of college life.
            Refresh and learn your campus ABCs through Vantage Magazine's
            crossword puzzles, curated for and about the Ateneo.
          </p>
          <p>
            Freshman or not, challenge and ask yourself: how well do you really
            know our Blue-lingo?
          </p>
        </section>
        <section className="flex flex-col mt-5 gap-2 relative">
          <button
            onClick={() => setShowModal(true)}
            className="bg-primary text-white text-center py-1 px-5 rounded-sm w-full"
          >
            How to Play
          </button>
          {getDay() < 3 && (
            <Link to={`/game/${getDay()}`}>
              <p className="bg-primary text-white text-center py-1 px-5 rounded-sm">
                Play Today's Crossword
              </p>
            </Link>
          )}
          <Link to="/archives">
            <p className="bg-primary text-white text-center py-1 px-5 rounded-sm">
              See All Games
            </p>
          </Link>
        </section>
      </section>
      {showModal && (
        <CrosswordInstructions onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
