function CrosswordInstructions({ onClose }) {
  return (
    <>
      <div className="absolute w-screen h-screen z-10 top-0 left-0 flex justify-center items-center backdrop-blur-xs">
        <div className="flex-col gap-5 text-black text-left border-2 border-[#FCD666] rounded-3xl transform scale-75 -translate-y-30">
          <div className="bg-[#FCD666] rounded-2xl px-10 py-10 flex flex-col items-left m-4 w-170 shadow-sm relative">
            <img
              onClick={onClose}
              src="/assets/close.svg"
              alt="Close"
              className="w-7 h-7 absolute top-5 right-5 cursor-pointer"
            />
            <h2 className="text-[24px] font-bold">How to Play</h2>
            <p className="text-base mb-5">
              The Campus Crossword will have three releases. Each puzzle will
              have different difficulty levels and categories, featuring terms
              used in a campus setting.
            </p>
            <ul className="ml-3 list-disc pl-6">
              <li className="mb-2">
                In each crossword, words will be arranged down or accross, and
                the player must guess each word correctly to complete the level.
              </li>
              <li className="mb-2">
                Each word will include a clue and description that can help the
                player guess the correct answer.
              </li>
              <li className="mb-5">
                Answers containing multiple words must be typed out in all caps
                with no spaces. Do not include punctuation marks in your guess,
                if any.
              </li>
            </ul>
            <p>
              The player will be timed and scored according to how many clues
              they answer correctly or incorrectly.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default CrosswordInstructions;
