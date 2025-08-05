type ClueDataType = {
  [index: string]: {
    clue: string;
    answer: string;
    row: number;
    col: number;
  };
};

type CrosswordType = {
  down: ClueDataType;
  across: ClueDataType;
};

export interface CrosswordState {
  [row: number]: {
    [col: number]: string;
  };
}

// use data from crosswords.json (crossword key)
export function generateInitialCrosswordState(
  data: CrosswordType,
): CrosswordState {
  const state: CrosswordState = {};
  console.log(data);
  for (const downNumber in data["down"]) {
    const clueData = data["down"][downNumber];
    for (let i = 0; i < clueData["answer"].length; i++) {
      if (!(clueData["row"] + i in state)) {
        state[clueData["row"] + i] = {};
      }
      state[clueData["row"] + i][clueData["col"]] = "";
    }
  }

  for (const acrossNumber in data["across"]) {
    const clueData = data["across"][acrossNumber];
    for (let i = 0; i < clueData["answer"].length; i++) {
      if (!(clueData["row"] + i in state)) {
        state[clueData["row"] + i] = {};
      }
      state[clueData["row"]][clueData["col"] + i] = "";
    }
  }

  return state;
}

export interface CrosswordAction {
  letter: string;
  row: number;
  col: number;
}

export interface UndoState {
  crosswordState: CrosswordState;
  undos: CrosswordAction[];
  redos: CrosswordAction[];
}

export type UndoAction =
  | { type: "undo" }
  | { type: "redo" }
  | { type: "add guess"; data: CrosswordAction };

export const initialUndo: UndoState = {
  crosswordState: {},
  undos: [],
  redos: [],
};

function applyCWActionToCWState(
  action: CrosswordAction,
  state: CrosswordState,
): CrosswordState {
  const newState = { ...state };
  newState[action.row][action.col] = action.letter;
  return newState;
}

export function undoReducer(state: UndoState, action: UndoAction): UndoState {
  switch (action.type) {
    case "undo": {
      return {
        undos: state.undos.slice(1),
        redos: [state.undos[0], ...state.redos],
        crosswordState: applyCWActionToCWState(
          state.undos[0],
          state.crosswordState,
        ),
      };
    }
    case "redo": {
      return {
        undos: [state.redos[0], ...state.undos],
        redos: state.redos.slice(1),
        crosswordState: applyCWActionToCWState(
          state.redos[0],
          state.crosswordState,
        ),
      };
    }
    case "add guess": {
      return {
        undos: [action.data, ...state.undos],
        redos: [],
        crosswordState: applyCWActionToCWState(
          action.data,
          state.crosswordState,
        ),
      };
    }
    default: {
      throw Error(
        "invalid action given: available actions are 'undo', 'redo', 'add guess'.",
      );
    }
  }
}
