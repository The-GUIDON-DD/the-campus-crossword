import { useContext } from "react";

import { CrosswordContext } from "@jaredreisinger/react-crossword";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import data from "../data/crosswords.json";

export default function SingleClues({ day }) {
  const {
    focused,
    selectedDirection: currentDirection,
    selectedNumber: currentNumber,
    handleClueSelected,
  } = useContext(CrosswordContext);

  const crossword = data[day].crossword;

  function handleQuestionChange(navigation: string) {
    let nextNumber = parseInt(currentNumber);
    if (navigation === "prev") nextNumber--;
    else if (navigation === "next") nextNumber++;

    // test if clue exists in current direction
    const otherDirection = currentDirection === "across" ? "down" : "across";
    if (crossword[currentDirection][nextNumber])
      handleClueSelected(currentDirection, nextNumber.toString());
    // test if clue exists in other direction
    else if (crossword[otherDirection][nextNumber])
      handleClueSelected(
        currentDirection === "across" ? "down" : "across", // hack
        nextNumber.toString(),
      );
  }

  let clue = "";
  if (currentNumber.length == 0) {
    clue =
      crossword[currentDirection][Object.keys(crossword[currentDirection])[0]];
  } else {
    clue = crossword[currentDirection][currentNumber];
  }

  return focused ? (
    <div className="w-full bg-[rgba(28,68,128,0.5)] flex justify-between items-center lg:hidden font-body text-white backdrop-blur-xs mt-4 px-4 rounded-sm">
      <button
        onClick={() => {
          handleQuestionChange("prev");
        }}
      >
        <FaChevronLeft color="white" size={32} />
      </button>
      <p className="py-4 mx-4 text-center">
        {currentNumber}-{currentDirection}: {clue.clue}
      </p>
      <button
        onClick={() => {
          handleQuestionChange("next");
        }}
      >
        <FaChevronRight color="white" size={32} />
      </button>
    </div>
  ) : (
    <></>
  );
}
