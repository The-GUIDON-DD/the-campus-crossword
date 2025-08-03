import { useContext } from "react";

import { CrosswordContext } from "@jaredreisinger/react-crossword";
import data from "../data/crosswords.json";

export default function SingleClues() {
  const {
    // rows,
    // cols,
    // gridData,
    // handleInputKeyDown,
    // handleInputChange,
    // handleCellClick,
    // handleInputClick,
    // registerFocusHandler,
    // focused,
    // selectedPosition: { row: focusedRow, col: focusedCol },
    selectedDirection: currentDirection,
    selectedNumber: currentNumber,
  } = useContext(CrosswordContext);
  console.log();

  return (
    <div className="w-full h-6 bg-red-500">
      {data[0].crossword[currentDirection][currentNumber].clue}
    </div>
  );
}
