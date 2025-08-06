import { Link } from "react-router";
import { IoIosArrowBack } from "react-icons/io";

function CrosswordInstructions() {
  return (
    <>
      <div className="w-11/12 h-full text-left max-w-[90dvw] bg-primary/50 font-body text-white rounded-2xl gap-5 px-10 py-8 flex flex-col items-left shadow-sm relative backdrop-blur-xs mt-5">
        <section className="flex flex-row justify-between items-center mb-5">
          <h2 className="text-4xl -mb-3 font-display font-medium">
            How to Play
          </h2>
          <Link to="/">
            <IoIosArrowBack className="scale-200" />
          </Link>
        </section>
        <p className="text-base">
          The Campus Crossword will have three releases. Each puzzle will have
          different difficulty levels and categories, featuring terms used in a
          campus setting.
        </p>
        <ul className="ml-3 list-disc pl-6">
          <li className="mb-3">
            In each crossword, words will be arranged down or accross, and the
            player must guess each word correctly to complete the level.
          </li>
          <li className="mb-3">
            Each word will include a clue and description that can help the
            player guess the correct answer.
          </li>
          <li className="mb-3">
            Answers containing multiple words must be typed out in all caps with
            no spaces. Do not include punctuation marks in your guess, if any.
          </li>
        </ul>
        <p>
          The player will be timed and scored according to how many clues they
          answer correctly or incorrectly.
        </p>
      </div>
    </>
  );
}

export default CrosswordInstructions;
