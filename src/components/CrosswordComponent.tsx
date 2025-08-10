import { CrosswordGrid, DirectionClues } from "@jaredreisinger/react-crossword";
import "./CrosswordComponent.css";
import SingleClues from "./SingleClues.js";
import { Link } from "react-router";
import { getDay } from "../utils/utils.js";

function CrosswordComponent({ day }) {
  return (
    <div className="flex flex-row w-full pt-5 lg:p-10 lg:pr-5 justify-center">
      <div className="w-full flex flex-col items-center">
        <div className="px-4 w-full min-w-70 max-w-full lg:max-w-[auto]">
          <CrosswordGrid />
        </div>
        <SingleClues day={day} />
        <div className="flex gap-4 font-body">
          <Link to={`/game/${getDay()}/close`} className="lg:hidden">
            <button className="bg-[rgba(19,62,128,0.5)] text-white rounded-4xl mt-4 px-8 py-3 backdrop-blur-xs">
              Submit
            </button>
          </Link>
          <Link to="/" className="lg:hidden">
            <button className="border border-white bg-transparent text-white rounded-4xl mt-4 px-8 py-3 backdrop-blur-xs">
              Exit
            </button>
          </Link>
        </div>
      </div>
      <div className="hidden lg:flex w-9/12">
        <DirectionClues direction="across" />
        <DirectionClues direction="down" />
      </div>
    </div>
  );
}

export default CrosswordComponent;
