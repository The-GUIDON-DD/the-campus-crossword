import data from "../data/crosswords.json";

function advanceCell(posX, posY, direction) {
  if (direction == "across") {
    return { x: posX + 1, y: posY };
  }

  return { x: posX, y: posY + 1 };
}

function clearWord(
  day: number,
  direction: string,
  clue: number,
  setGuess: (row: number, col: number, guess: string) => any,
) {
  const selectedClue = data[day].crossword[direction][clue];

  let position = { x: selectedClue.col, y: selectedClue.row };

  for (let i = 0; i < selectedClue.clue.length; i++) {
    setGuess(position.y, position.x, "");
    position = advanceCell(position.x, position.y, direction);
  }
}
