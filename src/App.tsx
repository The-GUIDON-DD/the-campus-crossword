import { useReducer, useRef, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import data from "./data/crosswords.json";
import "./App.css";

import Crossword, {
  CrosswordGrid,
  CrosswordProvider,
  ThemeProvider,
} from "@jaredreisinger/react-crossword";
import {
  generateInitialCrosswordState,
  initialUndo,
  undoReducer,
} from "./utils/undo";
import TestContext from "./TestContext";

function App() {
  function initUndoState(initArg: typeof initialUndo) {
    return {
      crosswordState: generateInitialCrosswordState(data[0]["crossword"]),
      undos: [],
      redos: [],
    };
  }

  const crosswordRef = useRef(null);
  const [undoState, undoDispatch] = useReducer(
    undoReducer,
    initialUndo,
    initUndoState,
  );

  // THESE FUNCTIONS WILL BE MOVED SOMEWHERE ELSE
  function recordGuess(row: number, col: number) {
    const guess = { row, col, letter: undoState.crosswordState[row][col] };
    undoDispatch({
      type: "add guess",
      data: guess,
    });
    console.log(undoState);
  }

  function undo() {
    if (undoState.undos.length <= 0) {
      return;
    }
    if (
      !(crosswordRef && crosswordRef.current && crosswordRef.current.setGuess)
    ) {
      throw Error("Crossword ref is not provided.");
    }

    const lastMove = undoState.undos[0];
    undoDispatch({
      type: "undo",
      undoneMove: {
        row: lastMove.row,
        col: lastMove.col,
        letter: undoState.crosswordState[lastMove.row][lastMove.col],
      },
    });
    crosswordRef.current.setGuess(lastMove.row, lastMove.col, lastMove.letter);
  }

  function redo() {
    if (undoState.redos.length <= 0) {
      return;
    }
    if (
      !(crosswordRef && crosswordRef.current && crosswordRef.current.setGuess)
    ) {
      throw Error("Crossword ref is not provided.");
    }
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <button
        onClick={() => {
          crosswordRef.current.fillAllAnswers();
        }}
      >
        Fill Crossword
      </button>
      <ThemeProvider
        theme={{
          allowNonSquare: true,
        }}
      >
        <CrosswordProvider
          data={data[0].crossword}
          ref={crosswordRef}
          onCellChange={(row, col, char) => recordGuess(row, col)}
        >
          <button onClick={undo}>Undo</button>
          <CrosswordGrid />
        </CrosswordProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
