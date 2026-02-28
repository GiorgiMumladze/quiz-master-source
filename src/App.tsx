import './App.css'
import { useState, useEffect } from 'react'
import Category from './Category';
import quizQuestions from './data/quiz-questions.json';

type Question = {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
};


function App() {

  const [gameStarted, setGameStarted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);

  const categories = [
    'General Knowledge',
    'Geography',
    'Animals',
    'Mathematics',
    'Science',
    'History',
    'Entertainment',
    'Video Games',
    'Sports',
    'Technology',
    'Literature',
    'Politics'
  ]

  const typedQuizQuestions = quizQuestions as Question[];

  useEffect(() => {
    if (selectedCategory) {
      const randomTen = typedQuizQuestions
        .filter((q) => q.category === selectedCategory)
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);

      setQuestions(randomTen);
      console.log(questions);
    }
  }, [selectedCategory]);

  const restartGame = () => {
    if (selectedCategory) {
      const randomTen = typedQuizQuestions
        .filter((q) => q.category === selectedCategory)
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);

      setQuestions(randomTen);
    }
  };

  return (
    <div className='app'>

      {
        !gameStarted &&
        <div className='main-wrapper'>
          <div className="main-header">
            <div className='main-header-name'>Trivia Game</div>
            <div className='main-header-info'>Choose Your Category</div>
          </div>
          <div className="categories-grid">
            {categories.map((category) => {
              return (
                <div key={category} className='category-card' onClick={
                  () => {
                    setSelectedCategory(category)
                    setGameStarted(true)
                  }}>
                  <div className='category-name'>{category}</div>
                </div>
              )
            })}
          </div>
        </div>
      }

      {
        gameStarted && questions.length > 0 &&
        <Category selectedCategory={selectedCategory}
          setGameStarted={setGameStarted}
          setSelectedCategory={setSelectedCategory}
          questions={questions}
          restartGame={restartGame} />
      }
    </div>
  )
}

export default App
