import React from 'react';
import styles from './Results.module.css';

function getPerformanceLevel(percentage) {
  if (percentage === 100) return 'Outstanding';
  if (percentage >= 90) return 'Excellent';
  if (percentage >= 80) return 'Very Good';
  if (percentage >= 70) return 'Good';
  if (percentage >= 60) return 'Fair';
  return 'Try Again';
}

function getPerformanceColor(percentage) {
  if (percentage >= 80) return '#28a745';
  if (percentage >= 60) return '#ffc107';
  return '#dc3545';
}

export default function Results({ score, total, answers, questions, onRetake, onHome }) {
  const percentage = Math.round((score / total) * 100);
  const level = getPerformanceLevel(percentage);
  const color = getPerformanceColor(percentage);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Quiz Complete! 🎉</h1>
        </div>

        <div className={styles.scoreBox} style={{ borderColor: color }}>
          <div className={styles.bigScore} style={{ color }}>
            {score}/{total}
          </div>
          <div className={styles.percentage}>{percentage}%</div>
          <div className={styles.level} style={{ color }}>
            {level}
          </div>
        </div>

        <div className={styles.message}>
          {percentage === 100 && <p>Perfect! You are a true Nigeria expert! 🇳🇬</p>}
          {percentage >= 80 && percentage < 100 && <p>Excellent! You know Nigeria well!</p>}
          {percentage >= 60 && percentage < 80 && <p>Good job! Learn more about Nigeria!</p>}
          {percentage < 60 && <p>Keep learning! Try again to improve your score!</p>}
        </div>

        <div className={styles.review}>
          <h2>Answer Review</h2>
          <div className={styles.answersList}>
            {questions.map((q, idx) => {
              const ans = answers[idx];
              const isCorrect = ans && ans.choice === q.answer;
              return (
                <div key={idx} className={`${styles.answerItem} ${isCorrect ? styles.correct : styles.wrong}`}>
                  <div className={styles.questionNum}>Q{idx + 1}</div>
                  <div className={styles.answerDetail}>
                    <strong>{q.question}</strong>
                    <div className={styles.your}>Your answer: {ans ? q.options[ans.choice] : 'No answer'}</div>
                    {!isCorrect && <div className={styles.correct}>Correct: {q.options[q.answer]}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.buttons}>
          <button className={styles.btnRetake} onClick={onRetake} aria-label="Retake quiz">
            Retake Quiz
          </button>
          <button className={styles.btnHome} onClick={onHome} aria-label="Go home">
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
