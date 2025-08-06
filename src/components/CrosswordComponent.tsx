import { CrosswordGrid, DirectionClues } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";
import SingleClues from "./SingleClues.js";

function CrosswordComponent() {
  return (
    <div className="flex flex-row w-full p-5 lg:p-10 lg:pr-5">
      <div className="w-500">
        <CrosswordGrid />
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
