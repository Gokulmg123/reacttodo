import React, { useState } from 'react';

// Quiz questions for different languages and lessons
const QUIZ_DATA = {
  en: {
    1: [
      {
        question: "What is the most common greeting in English?",
        options: ["Goodbye", "Hello", "Thank you", "Please"],
        correctAnswer: 1
      },
      {
        question: "Which phrase would you use when leaving?",
        options: ["Hello", "Good morning", "Goodbye", "Thank you"],
        correctAnswer: 2
      },
      {
        question: "What do you say when someone helps you?",
        options: ["Please", "Hello", "Thank you", "Goodbye"],
        correctAnswer: 2
      }
    ],
    2: [
      {
        question: "How do you introduce yourself?",
        options: ["My name is...", "I want...", "Where is...", "How much..."],
        correctAnswer: 0
      },
      {
        question: "What do you say when meeting someone new?",
        options: ["Goodbye", "Nice to meet you", "Thank you", "Please"],
        correctAnswer: 1
      }
    ]
  },
  es: {
    1: [
      {
        question: "¿Cuál es el saludo más común en español?",
        options: ["Adiós", "Hola", "Gracias", "Por favor"],
        correctAnswer: 1
      },
      {
        question: "¿Qué frase usarías al despedirte?",
        options: ["Hola", "Buenos días", "Adiós", "Gracias"],
        correctAnswer: 2
      }
    ]
  }
};

const Quiz = ({ lesson, language, onQuizComplete, onBackToLesson, translations }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const quizQuestions = QUIZ_DATA[language]?.[lesson.id] || QUIZ_DATA.en[1];

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      const finalScore = Math.round(((selectedAnswer === quizQuestions[currentQuestion].correctAnswer ? score + 1 : score) / quizQuestions.length) * 100);
      setShowResult(true);
      onQuizComplete(finalScore);
    }
  };

  const handleSubmit = () => {
    handleNextQuestion();
  };

  if (showResult) {
    return null; // Results are handled in App.js
  }

  return (
    <div className="quiz-container">
      <h2>{translations?.quiz || "Quiz"}: {lesson.title}</h2>
      
      <div className="quiz-progress">
        Question {currentQuestion + 1} of {quizQuestions.length}
      </div>

      <div className="quiz-question">
        {quizQuestions[currentQuestion].question}
      </div>

      <div className="quiz-options">
        {quizQuestions[currentQuestion].options.map((option, index) => (
          <div
            key={index}
            className={`quiz-option ${selectedAnswer === index ? 'selected' : ''}`}
            onClick={() => handleAnswerSelect(index)}
          >
            {option}
          </div>
        ))}
      </div>

      <div className="quiz-navigation">
        <button 
          className="quiz-button-back"
          onClick={onBackToLesson}
        >
          ← Back to Lesson
        </button>
        
        <button 
          className="quiz-button-submit"
          onClick={handleSubmit}
          disabled={selectedAnswer === null}
        >
          {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;