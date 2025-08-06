import { CrosswordGrid, DirectionClues } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";

function CrosswordComponent() {
  return (
    <section className="flex flex-row">
      <section className="w-3/6 h-158 m-5 shadow-xl">
        <CrosswordGrid />
      </section>
      <section className="w-1/2 m-2 flex flex-row">
        <div className="flex flex-col">
          <DirectionClues direction="across" />
        </div>
        <div className="flex flex-col">
          <DirectionClues direction="down" />
        </div>
      </section>
    </section>
  );
}

export default CrosswordComponent;
