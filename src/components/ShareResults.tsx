import React, { useContext } from "react";
import resultsData from "../data/results.json";
import { useOutletContext, useParams } from "react-router";
import { CrosswordContext } from "@jaredreisinger/react-crossword";
import { formatTime } from "../utils/utils";

const getFinalMessage = (day: number, score: number) => {
  const dayResult = resultsData.find((result) => result.day === day);
  if (!dayResult) return { results: "", message: "" };

  const { totalQuestions, ranges } = dayResult;

  // check score then get messaged based of that
  let message = "";
  for (const bracket of ranges) {
    if (score >= bracket.low && score <= bracket.high) {
      message = bracket.message;
      break;
    }
  }

  // return score and message
  return {
    result: `${score} out of ${totalQuestions} guessed correctly!`,
    message: message,
  };
};

interface ShareResultsProps {
  day: number;
  score: number;
}

const ShareResults: React.FC<ShareResultsProps> = ({ day, score }) => {
  const { result, message } = getFinalMessage(day, score);
  const ctx = useOutletContext();

  function shareResult() {
    const shareData = { text: `${result}\n${message}` };
    if (
      navigator.share &&
      navigator.canShare &&
      navigator.canShare(shareData)
    ) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(`${result}\n${message}`);
    }
  }

  return (
    <div className="flex flex-col justify-center items-center mt-10 mx-15">
      <div className="flex flex-col items-center justify-center backdrop-blur-sm shadow-[0_3px_10px_0_rgba(0,0,0,0.2)] gap-1 bg-[rgba(19,62,128,0.5)] rounded-2xl text-white text-center px-8 py-16">
        <h1 className="font-display text-4xl font-medium text-shadow-[0_2px_25px_rgba(8,25,63,0.3)]">
          {result}
        </h1>
        <h2 className="font-display font-medium text-shadow-[0_2px_25px_rgba(8,25,63,0.3)] text-3xl">
          {formatTime(ctx.timer)}
        </h2>
        <p className="font-footer text-lg">{message}</p>
      </div>
      <button
        onClick={shareResult}
        className="px-7 py-2 rounded-full bg-[rgba(28,68,128,0.5)] hover:bg-[rgba(28,68,128,0.8)] duration-300 ease-in-out backdrop-blur-sm hover:text-white mt-5 font-footer"
      >
        Share
      </button>
    </div>
  );
};

export default function SharePage() {
  const { gameIndex } = useParams();
  const crosswordContext = useContext(CrosswordContext);

  function getScore() {
    const guesses = crosswordContext.clues;
    if (!crosswordContext || !guesses) {
      return 0;
    }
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

  return <ShareResults day={parseInt(gameIndex) + 1} score={getScore()} />;
}
