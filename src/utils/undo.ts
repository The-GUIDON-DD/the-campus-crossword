export interface CrosswordAction {
  letter: string;
  row: number;
  col: number;
}

type UndoStack = CrosswordAction[];
type RedoStack = CrosswordAction[];

export interface UndoState {
  undos: UndoStack;
  redos: RedoStack;
}

export type UndoActions = "undo" | "redo" | "add guess";

export const initialUndo = {
  undos: [],
  redos: [],
};

export function undoReducer(
  state: UndoState,
  action: { type: UndoActions; data?: CrosswordAction },
) {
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
  }
}
