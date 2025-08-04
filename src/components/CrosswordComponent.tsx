import Timer from "./Timer.jsx";
import { CrosswordGrid, DirectionClues } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";
import SingleClues from "./SingleClues.js";

function CrosswordComponent() {
  return (
    <>
      <main className="w-auto h-full p-4 md:p-10 md:pr-5 flex justify-start">
        <div className="w-150 ">
          <Timer />
          <CrosswordGrid />
          <SingleClues />
          <button className="bg-[var(--color-primary)] mt-10 text-white w-60">
            Submit
          </button>
        </div>
      </main>
      <aside className="w-1/2 text-left p-10 h-full flex-row hidden md:flex">
        <div className="flex flex-col">
          <h2 className="font-bold pl-5 text-2xl mb-1">Across</h2>
          <DirectionClues direction="across" />
        </div>
        <div className="flex flex-col">
          <h2 className="font-bold pl-5 text-2xl mb-1">Down</h2>
          <DirectionClues direction="down" />
        </div>
      </aside>
    </>
  );
}

export default CrosswordComponent;
