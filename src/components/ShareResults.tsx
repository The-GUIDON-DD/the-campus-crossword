import React from "react";
import resultsData from "../data/results.json";
import { useNavigate } from "react-router";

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
  const navigate = useNavigate();

  const { result, message } = getFinalMessage(day, score);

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
    <div className="flex flex-col justify-center items-center min-h-screen text-white">
      <p className="text-9xl font-[500] font-display">BLUE-LINGO</p>
      <p className="text-7xl font-[500] font-display">THE CAMPUS CROSSWORD</p>
      <div className="flex gap-5 text-black text-left rounded-2xl">
        <div className="bg-[rgba(19,62,128,0.5)] rounded-xl p-15 gap-2 flex flex-col items-left m-4 max-w-85 shadow-sm text-center text-2xl backdrop-blur-xs text-white">
          <p className="font-display mb-4 font-[500] text-4xl">{result}</p>
          <p className="font-body">{message}</p>
        </div>
      </div>
      <button
        onClick={shareResult}
        className="bg-[rgba(19,62,128,0.5)] rounded-4xl mt-2 lg:mt-6 backdrop-blur-xs px-8 py-3"
      >
        Share
      </button>
      <button
        onClick={() => navigate("/")}
        className="border-[1px] border-white rounded-4xl mt-4 px-8 py-3 backdrop-blur-xs"
      >
        Return to Home
      </button>
    </div>
  );
};

export default ShareResults;
