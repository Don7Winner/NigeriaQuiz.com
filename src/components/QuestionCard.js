import React from 'react';
import styles from './QuestionCard.module.css';

export default function QuestionCard({ q, selected, onSelect, showAnswer }) {
  return (
    <div className={styles.card}>
      <div className={styles.qText} role="heading" aria-level={2}>{q.question}</div>
      <div role="radiogroup" aria-label={`Options for question`} className={styles.options}>
        {q.options.map((opt, idx) => {
          const isSelected = selected === idx;
          const isCorrect = showAnswer && idx === q.answer;
          const isWrong = showAnswer && isSelected && idx !== q.answer;
          const classNames = [styles.optionBtn, isCorrect ? styles.correct : '', isWrong ? styles.wrong : ''].join(' ');
          return (
            <button
              key={idx}
              className={classNames}
              role="radio"
              aria-checked={isSelected}
              aria-label={`Option ${idx + 1}: ${opt}`}
              onClick={() => onSelect(idx)}
              disabled={showAnswer}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
