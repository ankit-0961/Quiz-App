import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

function Question() {
  const { questions, currentQ, setCurrentQ, score, setScore } =
    useContext(QuizContext);
  const q = questions[currentQ];

  const handleAnswer = (option) => {
    if (option === q.answer) {
      setScore(score + 1);
    }
    setCurrentQ(currentQ + 1);
  };

  if (currentQ >= questions.length) {
    return <h2>Quiz Finished!</h2>;
  }

  return (
    <div>
      <h3>{q.question}</h3>
      {q.options.map((opt, i) => (
        <button key={i} onClick={() => handleAnswer(opt)}>
          {opt}
        </button>
      ))}
    </div>
  );
}

export default Question;
