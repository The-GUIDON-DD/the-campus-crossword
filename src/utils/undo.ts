export interface CrosswordAction {
  letter: string;
  row: number;
  col: number;
}

export interface UndoState {
  undos: CrosswordAction[];
  redos: CrosswordAction[];
}

export type UndoAction =
  | { type: "undo" }
  | { type: "redo" }
  | { type: "add guess"; data: CrosswordAction };

export const initialUndo: UndoState = {
  undos: [],
  redos: [],
};

export function undoReducer(state: UndoState, action: UndoAction): UndoState {
  switch (action.type) {
    case "undo": {
      return {
        undos: state.undos.slice(1),
        redos: [state.undos[0], ...state.redos],
      };
    }
    case "redo": {
      return {
        undos: [state.redos[0], ...state.undos],
        redos: state.redos.slice(1),
      };
    }
    case "add guess": {
      return { undos: [action.data, ...state.undos], redos: [] };
    }
    default: {
      throw Error(
        "invalid action given: available actions are 'undo', 'redo', 'add guess'.",
      );
    }
  }
}
