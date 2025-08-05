import { CrosswordGrid, DirectionClues } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";

function CrosswordComponent() {
  return (
    <div className="flex flex-row w-full p-10 pr-5">
      <div className="w-500">
        <CrosswordGrid />
      </div>
      <DirectionClues direction="across" />
      <DirectionClues direction="down" />
    </div>
  );
}

export default CrosswordComponent;
