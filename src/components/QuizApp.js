import React, { useState } from 'react';
import Home from './Home';
import QuestionScreen from './QuestionScreen';
import Results from './Results';
import QUESTIONS from '../data/questions';

function pickRandom(arr, n) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

export default function QuizApp() {
  const [screen, setScreen] = useState('home'); // 'home', 'quiz', 'results'
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    const randomQuestions = pickRandom(QUESTIONS, 10);
    setQuestions(randomQuestions);
    setCurrentIndex(0);
    setAnswers(Array(10).fill(null));
    setScore(0);
    setScreen('quiz');
  };

  const handleAnswer = (choice) => {
    const isCorrect = choice === questions[currentIndex].answer;
    const wasAnswered = answers[currentIndex];

    if (!wasAnswered) {
      if (isCorrect) setScore((s) => s + 1);
    } else if (!wasAnswered.correct && isCorrect) {
      setScore((s) => s + 1);
    } else if (wasAnswered.correct && !isCorrect) {
      setScore((s) => s - 1);
    }

    const newAnswers = answers.slice();
    newAnswers[currentIndex] = { choice, correct: isCorrect };
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setScreen('results');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  const handleTimeout = () => {
    if (answers[currentIndex] === null) {
      const newAnswers = answers.slice();
      newAnswers[currentIndex] = { choice: null, correct: false, timeout: true };
      setAnswers(newAnswers);
    }
    setTimeout(handleNext, 500);
  };

  const handleJump = (idx) => {
    setCurrentIndex(idx);
  };

  const retakeQuiz = () => {
    startQuiz();
  };

  const goHome = () => {
    setScreen('home');
  };

  if (screen === 'home') {
    return <Home onStart={startQuiz} />;
  }

  if (screen === 'results') {
    return (
      <Results
        score={score}
        total={questions.length}
        answers={answers}
        questions={questions}
        onRetake={retakeQuiz}
        onHome={goHome}
      />
    );
  }

  return (
    <QuestionScreen
      question={questions[currentIndex]}
      questionIndex={currentIndex}
      totalQuestions={questions.length}
      selectedAnswer={answers[currentIndex]?.choice ?? null}
      onAnswer={handleAnswer}
      onNext={handleNext}
      onPrev={handlePrev}
      onTimeout={handleTimeout}
      onJump={handleJump}
      questions={questions}
      answers={answers}
      isAnswered={answers[currentIndex] !== null}
    />
  );
}
