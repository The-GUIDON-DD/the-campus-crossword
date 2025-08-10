import React, { useContext, useEffect, useState } from "react";
import resultsData from "../data/results.json";
import data from "../data/crosswords.json";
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
  const [shareReady, setShareReady] = useState(false);
  const ctx = useOutletContext();

  function createShareCanvas() {
    const canvas = document.getElementById("share-canvas");
    const font = new FontFace(
      "MDNichromeTest",
      "url('/assets/fonts/md-nichrome-test-cdnfonts/MDNichromeTest-Dark.otf')",
    );

    font.load().then((font) => {
      document.fonts.add(font);
      const timeStr = formatTime(ctx.timer);
      const total =
        Object.keys(data[day - 1].crossword.across).length +
        Object.keys(data[day - 1].crossword.down).length;

      const { _, message } = getFinalMessage(day, score);

      const canvasctx = canvas.getContext("2d");
      if (!canvasctx) {
        return canvas;
      }
      const image = new Image(540, 960);
      image.src = "/assets/Share Template.png";
      image.onload = () => {
        canvasctx.drawImage(image, 0, 0);
        canvasctx.font = "48px MDNichromeTest";
        canvasctx.fillStyle = "white";
        canvasctx.shadowColor = "rgba(8,25,63,0.3)";
        canvasctx.shadowOffsetY = 2;
        canvasctx.shadowBlur = 15;
        canvasctx.fillText(timeStr, 215, 450);
        canvasctx.font = "20px MDNichromeTest";
        canvasctx.shadowColor = "rgba(8,25,63,0)";
        canvasctx.fillText(`${score} out of ${total}`, 235, 375);
        canvasctx.fillText(`guessed correctly`, 204, 400);
        canvasctx.font = "12px Chivo";
        switch (message) {
          case "True blue indeed!": {
            canvasctx.fillText(message, 220, 480);
            break;
          }
          case "That's okay, now you know more!": {
            canvasctx.fillText("That's okay!", 235, 480);
            canvasctx.fillText("Now you know more", 213, 495);
            break;
          }
          case "Keep trying, you’re on the right track!": {
            canvasctx.fillText("Keep trying,", 235, 480);
            canvasctx.fillText("you're on the right track!", 200, 495);
            break;
          }
          case "Aww, that was close! Better luck next time 🫡": {
            canvasctx.fillText("Aww, that was close!", 213, 480);
            canvasctx.fillText("Better luck next time 🫡", 210, 495);
            break;
          }
        }
        setShareReady(true);
      };
    });
  }

  useEffect(createShareCanvas, []);

  function downloadImage() {
    const canvas: HTMLCanvasElement = document.getElementById("share-canvas");
    const link = document.createElement("a");
    link.download = "The Campus Crossword Share.png";
    link.href = canvas.toDataURL("image/png", 1);
    link.click();
  }

  function shareResult() {
    if (navigator.share && navigator.canShare) {
      const canvas: HTMLCanvasElement = document.getElementById("share-canvas");
      canvas.toBlob(
        (blob) => {
          const shareData = {
            title: "Blue-lingo: The Campus Crossword",
            files: [
              new File([blob], "Blue-lingo: The Campus Crossword.png", {
                type: blob.type,
              }),
            ],
          };

          if (navigator.canShare(shareData)) {
            navigator.share(shareData).catch(() => downloadImage());
          } else {
            downloadImage();
          }
        },
        "image/png",
        1,
      );
    } else {
      downloadImage();
    }
  }

  return (
    <>
      <canvas
        id="share-canvas"
        width={540}
        height={960}
        style={{ display: "none" }}
      ></canvas>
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
          onClick={shareReady ? shareResult : undefined}
          className={`px-7 py-2 rounded-full ${shareReady ? "bg-[rgba(28,68,128,0.5)] hover:bg-[rgba(28,68,128,0.8)]" : "bg-[rgba(146,146,146,0.7)]"}  duration-300 ease-in-out backdrop-blur-sm hover:text-white mt-5 font-footer`}
        >
          Share
        </button>
      </div>
    </>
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
