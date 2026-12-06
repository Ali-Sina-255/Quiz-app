import React, { useContext } from 'react';
import Answer from './Answer';
import { QuizContext } from '../context/Quiz';

const Question = () => {
  const [state, dispatch] = useContext(QuizContext);

  console.log('state ===>', state);
  const nextQuestion = () => {
    // setCurrentQuestionIndex(currentQuestionIndex + 1);
    dispatch({ type: 'NEXT_QUESTION' });
  };
  return (
    <div>
      <p>First Question</p>
      <Answer />
      <p>Question 2 / out of {state.questions.length}</p>
      {state.questions[0].question}

      {state.questions[0].incorrectAnswers.map((answer) => {
        return (
          <ul>
            <li>{answer}</li>
          </ul>
        );
      })}

      <button onClick={nextQuestion}>Next Question {state.currentQuestionIndex}</button>
    </div>
  );
};

export default Question;
