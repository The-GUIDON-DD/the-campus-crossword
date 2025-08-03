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
    focused,
    // selectedPosition: { row: focusedRow, col: focusedCol },
    selectedDirection: currentDirection,
    selectedNumber: currentNumber,
  } = useContext(CrosswordContext);

  return focused ? (
    <div className="w-full  p-2 bg-[#FCD666]">
      {data[0].crossword[currentDirection][currentNumber].clue}
    </div>
  ) : (
    <></>
  );
}
