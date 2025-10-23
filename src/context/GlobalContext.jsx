import { createContext, useContext, useReducer, useMemo } from "react";

/* ---------- State init ---------- */
const initialState = {
  user: { name: "Anonyme" },
  character: null,
};

/* ---------- Reducers par slice ---------- */
function userReducer(state, action) {
  switch (action.type) {
    case "USER/SET_NAME":
      return { ...state, name: action.payload };
    default:
      return state;
  }
}

function characterReducer(state, action) {
  switch (action.type) {
    case "CHAR/SELECT":
      return action.payload;
    case "CHAR/CLEAR":
      return null;
    default:
      return state;
  }
}

/* ---------- Petit combineReducers maison ---------- */
function combineReducers(reducers) {
  return (state, action) => {
    const next = {};
    let changed = false;
    for (const key of Object.keys(reducers)) {
      next[key] = reducers[key](state[key], action);
      changed ||= next[key] !== state[key];
    }
    return changed ? next : state;
  };
}

const rootReducer = combineReducers({
  user: userReducer,
  character: characterReducer,
});

/* ---------- Contexte + Provider ---------- */
const GlobalContext = createContext();

export function GlobalProvider({ children }) {
  const [state, dispatch] = useReducer(rootReducer, initialState);

  // Facades d’actions (ergonomie)
  const api = useMemo(
    () => ({
      // user
      setUserName: (name) => dispatch({ type: "USER/SET_NAME", payload: name }),
      // character
      selectCharacter: (char) =>
        dispatch({ type: "CHAR/SELECT", payload: char }),
      clearCharacter: () => dispatch({ type: "CHAR/CLEAR" }),
    }),
    []
  );

  return (
    <GlobalContext.Provider value={{ state, ...api }}>
      {children}
    </GlobalContext.Provider>
  );
}

/* ---------- Hooks sélecteurs ---------- */
export function useUser() {
  const ctx = useContext(GlobalContext);
  return {
    user: ctx.state.user,
    setUserName: ctx.setUserName,
  };
}

export function useCharacter() {
  const ctx = useContext(GlobalContext);
  return {
    character: ctx.state.character,
    selectCharacter: ctx.selectCharacter,
    clearCharacter: ctx.clearCharacter,
  };
}
