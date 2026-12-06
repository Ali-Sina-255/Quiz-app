import React from 'react';

const Answer = ({data}) => {
  console.log(data)
  return (
     <>
          {data.questions[data.currentQuestionIndex].incorrectAnswers.map((answer) => {
        return (
          <ul>
            <li>{answer}</li>
          </ul>
        );
      })}
     </>
  );
};

export default Answer;
