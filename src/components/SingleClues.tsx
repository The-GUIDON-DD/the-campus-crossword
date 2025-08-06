import { useContext } from "react";

import { CrosswordContext } from "@jaredreisinger/react-crossword";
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

  return focused ? (
    <div className="w-full bg-[rgba(28,68,128,0.5)] flex justify-between items-center lg:hidden font-body text-white backdrop-blur-xs mt-4 px-4 rounded-sm">
      <img
        src="/assets/chevron-right.svg"
        alt=""
        className={`scale-x-[-1] cursor-pointer w-10 shrink-0`}
        onClick={() => {
          handleQuestionChange("prev");
        }}
      />
      <p className="py-4 mx-4 text-center">
        {currentNumber}-{currentDirection}:{" "}
        {crossword[currentDirection][currentNumber].clue}
      </p>
      <img
        src="/assets/chevron-right.svg"
        alt=""
        className="cursor-pointer w-10 shrink-0"
        onClick={() => {
          handleQuestionChange("next");
        }}
      />
    </div>
  ) : (
    <></>
  );
}
