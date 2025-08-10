import { useContext, useState } from "react";
import { CrosswordContext } from "@jaredreisinger/react-crossword";
import ShareResults from "./ShareResults";
import { useParams, Link } from "react-router";

function ClosingPage() {
  const { gameIndex } = useParams();
  function getClosingMessage() {
    if (gameIndex < 2) {
      return `That's a wrap for Day ${parseInt(gameIndex) + 1} of the Blue-lingo: The Campus Crossword.\n\nYou've unlocked key terms that are commonly used in both academic and campus slang. Now, you are one step closer to mastering the Atenean slang!\n\nCome back tomorrow for a new crossword to challenge your skills and put your knowledge to the test.`;
    } else {
      return `Congratulations! You have officially completed the final day of The Campus Crossword. Along the way, you’ve likely picked up some valuable terms and common slang used by fellow Ateneans that you may or may not already know! Despite the jitters and uncertainty a new academic year brings, you’re now ready to take on another year with lingo that you can rock on campus!`;
    }
  }
  return (
    <div className="flex flex-col justify-center items-center mt-10 px-5">
      <div className="flex flex-col items-center justify-center backdrop-blur-sm shadow-[0_3px_10px_0_rgba(0,0,0,0.2)] w-full md:w-6/12 gap-1 bg-[rgba(19,62,128,0.5)] rounded-2xl text-white text-center px-20 py-16">
        {gameIndex < 2 && (
          <h1 className="font-medium mb-2 text-4xl font-display">
            Good job, Atenean!
          </h1>
        )}
        <p className="font-footer text-lg whitespace-pre-wrap">
          {getClosingMessage()}
        </p>
      </div>
      <Link to={`/game/${gameIndex}/share`}>
        <p className="px-7 py-2 rounded-full bg-[rgba(28,68,128,0.5)] hover:bg-[rgba(28,68,128,0.8)] shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] duration-300 ease-in-out backdrop-blur-sm hover:text-white mt-5 font-footer">
          View Score
        </p>
      </Link>
    </div>
  );
}

function CloseShare() {
  const [page, setPage] = useState("close");

  const { gameIndex } = useParams();
  const crosswordContext = useContext(CrosswordContext);

  function getScore() {
    const guesses = crosswordContext.clues;
    let correct = 0;
    for (const direction of Object.keys(guesses)) {
      for (const clue of guesses[direction]) {
        if (clue.correct) {
          correct += 1;
        }
      }
    }

    return correct;
  }

  function goToShare() {
    setPage("share");
  }

  return (
    <section className="flex flex-col items-center justify-center size-full min-h-screen text-white backdrop-blur-xs">
      <img src="/assets/LogoLongWhite.svg" alt="" />
      <h1 className="uppercase font-display text-7xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-semibold mt-8">
        BLUE-LINGO
      </h1>
      <h2 className="capitalize font-display text-6xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-medium text-center">
        The Campus Crossword
      </h2>
      {page == "close" ? (
        <ClosingPage goToShare={goToShare} />
      ) : (
        <ShareResults day={parseInt(gameIndex) + 1} score={getScore()} />
      )}
      <Link to="/">
        <p className="px-7 py-2 rounded-full border-white border bg-transparent text-white hover:text-white font-footer my-4">
          Return to Home
        </p>
      </Link>
    </section>
  );
}

export default ClosingPage;
