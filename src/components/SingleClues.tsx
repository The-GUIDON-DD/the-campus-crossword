import { useContext } from "react";

import { CrosswordContext } from "@jaredreisinger/react-crossword";
import data from "../data/crosswords.json";

export default function SingleClues() {
  const {
    focused,
    selectedDirection: currentDirection,
    selectedNumber: currentNumber,
    handleClueSelected,
  } = useContext(CrosswordContext);

  function handleQuestionChange(navigation: String) {
    let nextNumber = parseInt(currentNumber);
    if (navigation === "prev") nextNumber--;
    else if (navigation === "next") nextNumber++;

    // test if clue exists in current direction
    let otherDirection = currentDirection === "across" ? "down" : "across";
    if (data[0].crossword[currentDirection][nextNumber])
      handleClueSelected(currentDirection, nextNumber.toString());
    // test if clue exists in other direction
    else if (data[0].crossword[otherDirection][nextNumber])
      handleClueSelected(
        currentDirection === "across" ? "down" : "across", // hack
        nextNumber.toString(),
      );
  }

  return focused ? (
    <div className="w-full p-2 bg-[#FCD666] flex justify-between gap-4 lg:hidden">
      <img
        src="/assets/chevron-right.svg"
        alt=""
        className={`scale-x-[-1] cursor-pointer`}
        onClick={() => {
          handleQuestionChange("prev");
        }}
      />
      {currentNumber}-{currentDirection}:{" "}
      {data[0].crossword[currentDirection][currentNumber].clue}
      <img
        src="/assets/chevron-right.svg"
        alt=""
        className="cursor-pointer"
        onClick={() => {
          handleQuestionChange("next");
        }}
      />
    </div>
  ) : (
    <></>
  );
}
