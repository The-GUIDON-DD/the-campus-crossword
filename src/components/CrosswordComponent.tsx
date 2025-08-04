import { CrosswordGrid, DirectionClues } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";

function CrosswordComponent() {
  return (
    <div className="flex flex-row">
      <main className="w-1/2 p-10 pr-5 justify-start">
        <div className="w-full">
          <CrosswordGrid />
        </div>
      </main>
      <aside className="w-1/2 text-left p-10 flex flex-row">
        <div className="flex flex-col">
          <h2 className="font-bold pl-5 text-2xl mb-1">Across</h2>
          <DirectionClues direction="across" />
        </div>
        <div className="flex flex-col">
          <h2 className="font-bold pl-5 text-2xl mb-1">Down</h2>
          <DirectionClues direction="down" />
        </div>
      </aside>
    </div>
  );
}

export default CrosswordComponent;
