import { createContext, useReducer } from 'react';
export const QuizContext = createContext();
import data from '../data.js';
const initialState = {
  currentQuestionIndex: 0,
  questions: data,
  correctAnswer: [],
};

const reducer = (state, action) => {
  if (action.type === 'NEXT_QUESTION') {
    return { ...state, currentQuestionIndex: state.currentQuestionIndex + 1 };
  }
  if (action.type === '') return state;
};

export const QuizContextProvider = ({ children }) => {
  const value = useReducer(reducer, initialState);

  return <QuizContext value={value}>{children}</QuizContext>;
};
