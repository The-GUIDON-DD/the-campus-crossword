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
    <div className="flex flex-col justify-center items-center mt-10 mx-15">
      <img src="/assets/LogoLight.svg" alt="" className="mb-12" />
      <div className="flex flex-col items-center justify-center backdrop-blur-sm shadow-[0_3px_10px_0_rgba(0,0,0,0.2)] gap-1 bg-[rgba(19,62,128,0.5)] rounded-2xl text-white text-center px-8 py-16">
        <h1 className="mb-4 font-display text-4xl font-medium">{result}</h1>
        <p className="font-footer text-lg">{message}</p>
      </div>
      <button
        onClick={shareResult}
        className="px-7 py-2 rounded-full bg-[rgba(28,68,128,0.5)] hover:bg-[rgba(28,68,128,0.8)] shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] duration-300 ease-in-out backdrop-blur-sm hover:text-white mt-10 font-footer"
      >
        Share
      </button>
      <button
        onClick={() => navigate("/")}
        className="border-[1px] border-white rounded-4xl mt-4 px-8 py-2 backdrop-blur-xs font-footer"
      >
        Return to Home
      </button>
    </div>
  );
};

export default ShareResults;
