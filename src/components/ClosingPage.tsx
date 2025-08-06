import { useContext, useState } from "react";
import { CrosswordContext } from "@jaredreisinger/react-crossword";
import ShareResults from "./ShareResults";
import { useParams } from "react-router";
import { useNavigate } from "react-router";

function ClosingPage({ goToShare }) {
  const { gameIndex } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen text-white">
      <p className="text-9xl font-[500] font-display">BLUE-LINGO</p>
      <p className="text-7xl font-[500] font-display">THE CAMPUS CROSSWORD</p>
      <div className="flex text-left rounded-2xl">
        <div className="bg-[rgba(19,62,128,0.5)] rounded-xl p-10 lg:px-25 lg:py-15 flex flex-col items-left m-4 max-w-150 lg:max-w-200 shadow-sm text-center backdrop-blur-xs">
          {gameIndex < 2 && (
            <p className="font-display font-[500] mb-8 text-4xl">
              Good job, Atenean!
            </p>
          )}
          <p className="font-body lg:text-[1.75rem]">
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
        className="bg-[rgba(19,62,128,0.5)] text-white rounded-4xl mt-4 px-8 py-3 backdrop-blur-xs"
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

  if (page == "close") {
    return <ClosingPage goToShare={goToShare} />;
  } else {
    return <ShareResults day={parseInt(gameIndex) + 1} score={getScore()} />;
  }
}

export default CloseShare;
