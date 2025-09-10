import Question from "./components/Question";
import Result from "./components/Result";
import { useContext } from "react";
import { QuizContext } from "./context/QuizContext";

function App() {
  const { currentQ, questions } = useContext(QuizContext);

  return (
    <div>
      <h1>React Quiz App</h1>
      {currentQ < questions.length ? <Question /> : <Result />}
    </div>
  );
}

export default App;
