import { IoIosArrowBack } from "react-icons/io";

function CrosswordInstructions() {
  return (
    <>
      <div className="absolute w-screen h-screen z-10 top-0 left-0 flex justify-center items-center">
        <div className="bg-primary/50 font-Chivo text-white rounded-2xl px-10 py-10 flex flex-col items-left px-10 w-170 shadow-sm relative backdrop-blur-xs">
          <IoIosArrowBack className="absolute top-10 right-10" />
          <h2 className="text-[24px] font-bold">How to Play</h2>
          <p className="text-base mb-5">
            The Campus Crossword will have three releases. Each puzzle will have
            different difficulty levels and categories, featuring terms used in
            a campus setting.
          </p>
          <ul className="ml-3 list-disc pl-6">
            <li className="mb-2">
              In each crossword, words will be arranged down or accross, and the
              player must guess each word correctly to complete the level.
            </li>
            <li className="mb-2">
              Each word will include a clue and description that can help the
              player guess the correct answer.
            </li>
            <li className="mb-5">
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
