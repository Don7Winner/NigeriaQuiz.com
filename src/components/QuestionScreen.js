import React, { useState, useEffect } from 'react';
import QuestionCard from './QuestionCard';
import Timer from './Timer';
import NavMenu from './NavMenu';
import styles from './QuestionScreen.module.css';

export default function QuestionScreen({
  question,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  onAnswer,
  onNext,
  onPrev,
  onTimeout,
  onJump,
  questions,
  answers,
  isAnswered,
}) {
  const [timerKey, setTimerKey] = useState(0);

  // Reset timer when question index changes
  useEffect(() => {
    setTimerKey((k) => k + 1);
  }, [questionIndex]);

  const handleTimeout = () => {
    onTimeout();
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.title}>
          Question {questionIndex + 1} of {totalQuestions}
        </div>
        <Timer seconds={30} onExpire={handleTimeout} resetKey={timerKey} />
      </div>

      <div className={styles.main}>
        <div className={styles.content}>
          <QuestionCard
            q={question}
            selected={selectedAnswer}
            onSelect={onAnswer}
            showAnswer={isAnswered}
          />

          <div className={styles.controls}>
            <button
              className={styles.btnPrev}
              onClick={onPrev}
              disabled={questionIndex === 0}
              aria-label="Previous question"
            >
              ← Previous
            </button>
            <button
              className={styles.btnNext}
              onClick={onNext}
              disabled={!isAnswered}
              aria-label="Next question"
            >
              Next →
            </button>
          </div>
        </div>

        <aside className={styles.sidebar}>
          <NavMenu
            questions={questions}
            currentIndex={questionIndex}
            answers={answers}
            onJump={onJump}
          />
        </aside>
      </div>
    </div>
  );
}
