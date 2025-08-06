import { CrosswordGrid, DirectionClues } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";
import SingleClues from "./SingleClues.js";
import { Link } from "react-router";
import { getDay } from "../utils/utils.js";

function CrosswordComponent() {
  return (
    <div className="flex flex-row w-full pt-10 lg:p-10 lg:pr-5 justify-center">
      <div className="w-full flex flex-col items-center">
        <div className="px-4 w-full min-w-120 max-w-200 lg:max-w-[auto]">
          <CrosswordGrid />
        </div>
        <SingleClues />
        <Link to={`/game/${getDay()}/close`}>
          <button className="bg-[rgba(19,62,128,0.5)] text-white rounded-4xl mt-4 px-8 py-3 backdrop-blur-xs">
            Submit
          </button>
        </Link>
      </div>
      <div className="hidden lg:flex">
        <DirectionClues direction="across" />
        <DirectionClues direction="down" />
      </div>
    </div>
  );
}

export default CrosswordComponent;
