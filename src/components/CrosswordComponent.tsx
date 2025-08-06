import { CrosswordGrid, DirectionClues } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";
import SingleClues from "./SingleClues.js";

function CrosswordComponent() {
  return (
    <div className="flex flex-row w-full pt-10 lg:p-10 lg:pr-5 justify-center">
      <div className="w-full flex flex-col items-center">
        <div className="px-4 w-full min-w-120 max-w-200 lg:max-w-[auto]">
          <CrosswordGrid />
        </div>
        <SingleClues />
      </div>
      <div className="hidden lg:flex">
        <DirectionClues direction="across" />
        <DirectionClues direction="down" />
      </div>
    </div>
  );
}

export default CrosswordComponent;
