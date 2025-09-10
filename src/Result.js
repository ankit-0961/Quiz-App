import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

function Result() {
  const { score, questions } = useContext(QuizContext);
  return (
    <div>
      <h2>
        Final Score: {score} / {questions.length}
      </h2>
    </div>
  );
}

export default Result;
