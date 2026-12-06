import React, { useContext } from 'react';
import Answer from './Answer';
import { QuizContext } from '../context/Quiz';

const Question = () => {
  const [state, dispatch] = useContext(QuizContext);

  const nextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION' });
  };
  return (
    <div>
      <p>First Question</p>
      <p>
        Question {state.currentQuestionIndex + 1} / out of {state.questions.length}
      </p>
      {state.questions[state.currentQuestionIndex].question}
      <Answer data={state} />

      <button onClick={nextQuestion}>Next Question {state.currentQuestionIndex}</button>
    </div>
  );
};

export default Question;
