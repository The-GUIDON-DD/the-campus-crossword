function CrosswordInstructions() {
  return (
    <>
      <div className="border ">
        <div className="">
          <button>X</button>
          <h1>How to Play</h1>
          <p>
            The Campus Crossword will have three releases. Each puzzle will have
            different difficulty levels and categories, featuring terms used in
            a campus setting.
          </p>
          <ul>
            <li>
              In each crossword, words will be arranged down or accross, and the
              player must guess each word correctly to complete the level.
            </li>
            <li>
              Each word will include a clue and description that can help the
              player guess the correct answer.
            </li>
            <li>
              Answers containing multiple words must be typed out in all caps
              with no spaces. Do not include punctuation marks in your guess, if
              any.
            </li>
          </ul>
          <p>
            The player will be timed and scored according to how many clues they
            answer correctly or incorrectly.
          </p>
        </div>
      </div>
    </>
  );
}

export default CrosswordInstructions;
