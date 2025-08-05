import React from "react";
import resultsData from "../data/results.json";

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
    <div className="flex flex-col justify-center items-center min-h-screen">
      <div className="flex gap-5 text-black text-left border-2 border-[#FCD666] rounded-2xl">
        <div className="bg-[#FCD666] rounded-xl px-15 py-35 gap-2 flex flex-col items-left m-4 w-85 shadow-sm text-center text-2xl">
          <p className="font-bold mb-4">{result}</p>
          <p>{message}</p>
        </div>
      </div>
      <button
        onClick={shareResult}
        className="bg-primary text-white py-1 px-5 rounded-sm mt-12 w-60"
      >
        Share
      </button>
    </div>
  );
};

export default ShareResults;
