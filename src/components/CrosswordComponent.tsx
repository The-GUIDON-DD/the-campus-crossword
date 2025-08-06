import { CrosswordGrid, DirectionClues } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";
import SingleClues from "./SingleClues.js";

function CrosswordComponent() {
  return (
    <div className="flex flex-row w-full lg:p-10 lg:pr-5">
      <div>
        <div className="px-4">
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
