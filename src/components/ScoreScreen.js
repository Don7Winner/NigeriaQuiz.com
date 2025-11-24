import React from 'react';
import styles from './ScoreScreen.module.css';

export default function ScoreScreen({ score, total, onRetake }) {
  return (
    <div className={styles.scoreCard} role="status" aria-live="polite">
      <div className={styles.big}>{score}/{total}</div>
      <div className={styles.sub}>Nice one! You scored <strong>{score}</strong> out of {total}.</div>
      <button className={styles.btn} onClick={onRetake} aria-label="Retake quiz">Retake Quiz</button>
    </div>
  );
}
