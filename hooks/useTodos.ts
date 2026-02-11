import { useReducer } from "react";

export type Todo = {
  id: string;
  text: string;
  done: boolean;
};

type Action =
  | { type: "ADD"; text: string }
  | { type: "TOGGLE"; id: string };

const reducer = (state: Todo[], action: Action): Todo[] => {
  switch (action.type) {
    case "ADD":
      if (action.text.trim() === "") return state;

      const newTodo: Todo = {
        id: Date.now().toString(),
        text: action.text,
        done: false,
      };

      return [...state, newTodo];

    case "TOGGLE":
      return state.map((todo) =>
        todo.id === action.id
          ? { ...todo, done: !todo.done }
          : todo
      );

    default:
      return state;
  }
};

export const useTodos = () => {
  const [todos, dispatch] = useReducer(reducer, []);

  const addTask = (text: string) => {
    dispatch({ type: "ADD", text });
  };

  const toggleDone = (id: string) => {
    dispatch({ type: "TOGGLE", id });
  };

  return { todos, addTask, toggleDone };
};
