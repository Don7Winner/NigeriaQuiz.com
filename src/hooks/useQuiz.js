import { useState, useCallback, useEffect } from 'react';

export function useQuiz(questions) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null));
  const [score, setScore] = useState(0);

  const selectAnswer = useCallback((choice) => {
    setAnswers((prev) => {
      const newAnswers = prev.slice();
      const question = questions[currentIndex];
      const isCorrect = choice === question.answer;
      const wasAnswered = newAnswers[currentIndex] !== null;

      if (!wasAnswered) {
        if (isCorrect) setScore((s) => s + 1);
      } else {
        const wasCorrect = newAnswers[currentIndex].correct;
        if (wasCorrect && !isCorrect) setScore((s) => s - 1);
        if (!wasCorrect && isCorrect) setScore((s) => s + 1);
      }

      newAnswers[currentIndex] = { choice, correct: isCorrect };
      return newAnswers;
    });
  }, [currentIndex, questions]);

  const nextQuestion = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, questions.length]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  }, [currentIndex]);

  const jumpTo = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  const timeoutQuestion = useCallback(() => {
    if (answers[currentIndex] === null) {
      setAnswers((prev) => {
        const newAnswers = prev.slice();
        newAnswers[currentIndex] = { choice: null, correct: false, timeout: true };
        return newAnswers;
      });
    }
  }, [currentIndex, answers]);

  return {
    currentIndex,
    currentQuestion: questions[currentIndex],
    answers,
    score,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    jumpTo,
    timeoutQuestion,
  };
}

export function useTimer(duration, onExpire, resetKey) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration, resetKey]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onExpire();
      return;
    }

    const id = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [timeLeft, onExpire]);

  return timeLeft;
}
