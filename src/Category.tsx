import './Category.css';
import { GrNext } from "react-icons/gr";
import { GrPrevious } from "react-icons/gr";
import { useState, useEffect } from 'react';

type CategoryProps = {
  selectedCategory: string | null;
  setGameStarted: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string | null>>;
  questions: Question[];
  restartGame: () => void;
}

type Question = {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
};

function Category({
  selectedCategory,
  setGameStarted,
  setSelectedCategory,
  questions,
  restartGame
}: CategoryProps) {

  const [currentIndex, setCurrentIndex] = useState(0);

  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);

  const [correctGuess, setCorrectGuess] = useState(0);

  const currentQuestion = questions[currentIndex];

  const isGameFinished = userAnswers.length > 0 &&
    userAnswers.every(answer => answer !== null);


  useEffect(() => {
    setUserAnswers(Array(questions.length).fill(null));
    setCurrentIndex(0);
    setCorrectGuess(0);
  }, [questions]);

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleGuess = (index: number) => {

    if (userAnswers[currentIndex] !== null) return;

    const updatedAnswers = [...userAnswers];
    updatedAnswers[currentIndex] = index;
    setUserAnswers(updatedAnswers);

    if (index === currentQuestion.correctAnswerIndex) {
      setCorrectGuess(prev => prev + 1);
    }
  };

  const handleRestart = () => {
    restartGame();
  };

  return (
    <div className='game-wrapper'>
      <div className='game-header'>
        <div className='game-header-name'>{selectedCategory} Quiz</div>
        <div className="game-header-point-counter">
          🏆{correctGuess}/10 Points
        </div>
      </div>

      <div className='game-content'>

        {isGameFinished && (
          <div className="modal-overlay">
            <div className="game-finished">
              <div style={{ fontSize: '34px' }}>Game Finished 🎉</div>
              <div style={{ fontSize: '24px' }}>
                Your Score: {correctGuess} / 10
              </div>
              <button className='play-again-button' onClick={handleRestart}>
                Play Again
              </button>
              <button
                className='back-to-menu-button'
                onClick={() => {
                  setGameStarted(false);
                  setSelectedCategory(null);
                }}
              >
                Back to Menu
              </button>
            </div>
          </div>
        )}

        <div className='game-content-questions'>
          {questions.map((_, index) => (
            <div
              key={index}
              className={`game-content-question-number ${userAnswers[index] !== null
                  ? 'game-content-question-number-lighted'
                  : ''
                }`}
            >
              {index + 1}
            </div>
          ))}
        </div>

        <div className='question-number'>
          Question {currentIndex + 1}
        </div>

        <div className='game-content-question'>
          {currentQuestion.question}
        </div>

        <div className='game-content-question-answers'>
          {currentQuestion.options.map((option, index) => {

            const selected = userAnswers[currentIndex];
            const isAnswered = selected !== null;
            const isCorrect = index === currentQuestion.correctAnswerIndex;
            const isSelected = index === selected;

            return (
              <button
                key={index}
                disabled={isAnswered}
                onClick={() => handleGuess(index)}
                className={`game-content-question-answer
                  ${isAnswered && isCorrect ? 'correct' : ''}
                  ${isAnswered && isSelected && !isCorrect ? 'wrong' : ''}
                `}
              >
                {option}

                {isAnswered && isCorrect && <span className="mark">✔</span>}
                {isAnswered && isSelected && !isCorrect && <span className="mark">✖</span>}
              </button>
            );
          })}
        </div>

        <div className='game-content-footer'>
          <GrPrevious
            className='prev-button'
            onClick={handlePrev}
          />
          <GrNext
            className='next-button'
            onClick={handleNext}
          />
        </div>
      </div>

      <div className="game-footer">
        <button
          className='back-button'
          onClick={() => {
            setGameStarted(false);
            setSelectedCategory(null);
          }}
        >
          Back
        </button>

        <button
          className="restart-game-button"
          onClick={handleRestart}
        >
          Restart Game
        </button>
      </div>
    </div>
  );
}

export default Category;