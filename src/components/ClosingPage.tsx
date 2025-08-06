import { useContext, useState } from "react";
import { CrosswordContext } from "@jaredreisinger/react-crossword";
import ShareResults from "./ShareResults";
import { useNavigate } from "react-router";
import { useParams, Link } from "react-router";

function ClosingPage({ goToShare }) {
  const { gameIndex } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen text-white">
      <p className="text-9xl font-[500] font-display">BLUE-LINGO</p>
      <p className="text-7xl font-[500] font-display">THE CAMPUS CROSSWORD</p>
      <div className="flex text-left rounded-2xl">
        <div className="bg-[rgba(19,62,128,0.5)] rounded-xl p-10 lg:px-25 lg:py-15 flex flex-col items-left m-4 max-w-150 lg:max-w-200 text-center backdrop-blur-sm shadow-[0_3px_10px_0_rgba(0,0,0,0.2)] ">
          {gameIndex < 2 && (
            <p className="font-display font-medium mb-8 text-4xl">
              Good job, Atenean!
            </p>
          )}
          <p className="font-body lg:text-xl">
            {gameIndex < 2 ? (
              <>
                <p>
                  That's a wrap for Day {parseInt(gameIndex) + 1} of the: The
                  Campus Crossword.
                </p>
                <br />
                <p>
                  You've unlocked key terms that are commonly used in both
                  academic and campus slang. Now you are one step closer to
                  mastering the Atenean slang!
                </p>
                <br />
                <p>
                  Comeback tomorrow for a new crossword to challenge your skills
                  and put your knowledge to the test.
                </p>
              </>
            ) : (
              <>
                Congratulations! You have officially completed the final day of
                The Campus Crossword. Along the way, you’ve likely picked up
                some valuable terms and common slang used by fellow Ateneans
                that you may or may not already know! Despite the jitters and
                uncertainty a new academic year brings, you’re now ready to take
                on another year with lingo that you can rock on campus!
              </>
            )}
          </p>
        </div>
      </div>
      <button
        onClick={goToShare}
        className="px-7 py-2 rounded-full bg-[rgba(28,68,128,0.5)] hover:bg-[rgba(28,68,128,0.8)] shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] duration-300 ease-in-out backdrop-blur-sm hover:text-white mt-5 font-footer"
      >
        View Score
      </button>
      <button
        onClick={() => navigate("/")}
        className="border-[1px] border-white text-white rounded-4xl mt-4 px-8 py-3 backdrop-blur-xs"
      >
        Return to Home
      </button>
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
    <section className="flex flex-col items-center justify-center size-full text-white">
      <img src="/assets/LogoLongWhite.svg" alt="" />
      <h1 className="uppercase font-display text-7xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-semibold">
        BLUE-LINGO
      </h1>
      <h2 className="capitalize font-display text-6xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-medium">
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

export default CloseShare;
