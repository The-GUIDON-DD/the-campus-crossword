import { useContext } from "react";

import { CrosswordContext } from "@jaredreisinger/react-crossword";
import data from "../data/crosswords.json";

export default function SingleClues() {
  const {
    focused,
    selectedDirection: currentDirection,
    selectedNumber: currentNumber,
  } = useContext(CrosswordContext);

  return focused ? (
    <div className="w-full  p-2 bg-[#FCD666] md:hidden">
      {data[0].crossword[currentDirection][currentNumber].clue}
    </div>
  ) : (
    <></>
  );
}
