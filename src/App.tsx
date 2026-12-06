import Quiz from './components/Quiz';
import { QuizContext } from './context/Quiz';
const App = () => {
  console.log('render', QuizContext);
  return (
    <div>
      <Quiz />
    </div>
  );
};

export default App;
