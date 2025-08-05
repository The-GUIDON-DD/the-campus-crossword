import data from "../data/crosswords.json";

function advanceCell(posX: number, posY: number, direction: "across" | "down") {
  if (direction == "across") {
    return { x: posX + 1, y: posY };
  }

  return { x: posX, y: posY + 1 };
}

export function clearWord(
  day: number,
  direction: string,
  clue: string,
  setGuess: (row: number, col: number, guess: string) => void,
) {
  console.log(day, direction, clue);
  const selectedClue = data[day]["crossword"][direction][clue];

  let position = { x: selectedClue.col, y: selectedClue.row };

  for (let i = 0; i < selectedClue.clue.length; i++) {
    setGuess(position.y, position.x, "");
    position = advanceCell(position.x, position.y, direction);
  }
}
