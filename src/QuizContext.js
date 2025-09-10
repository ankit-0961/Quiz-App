import { createContext, useState } from "react";
import questions from "../data/questions.json";

export const QuizContext = createContext();

export function QuizProvider({ children }) {
  const [score, setScore] = useState(0);
  const [currentQ, setCurrentQ] = useState(0);

  return (
    <QuizContext.Provider
      value={{ score, setScore, currentQ, setCurrentQ, questions }}
    >
      {children}
    </QuizContext.Provider>
  );
}
