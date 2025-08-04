import { CrosswordGrid } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";

function CrosswordClues({
  direction,
  clues,
}: {
  direction: "across" | "down";
  clues: any;
}) {
  return (
    <div className="direction">
      <div className="header">{direction.toUpperCase()}</div>
      <div className="clues">
        {Object.entries(clues).map(([number, clueData]: [string, any]) => (
          <div key={number} className="clue">
            <strong className="align-center">{number}</strong>{" "}
            <span>{clueData.clue}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CrosswordComponent({ crosswordData }: { crosswordData: any }) {
  return (
    <div className="flex flex-row">
      <main className="w-1/2 p-10 pr-5 justify-start">
        <div className="w-full">
          <CrosswordGrid />
        </div>
      </main>
      <aside className="w-1/2 text-left p-10 flex flex-row">
        <div className="flex flex-col">
          <CrosswordClues direction="across" clues={crosswordData.across} />
        </div>
        <div className="flex flex-col">
          <CrosswordClues direction="down" clues={crosswordData.down} />
        </div>
      </aside>
    </div>
  );
}

export default CrosswordComponent;
