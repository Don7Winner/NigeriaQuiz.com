import React from 'react';
import styles from './NavMenu.module.css';

export default function NavMenu({ questions, currentIndex, answers, onJump }) {
  return (
    <nav className={styles.nav} aria-label="Question navigation">
      <div className={styles.list}>
        {questions.map((q, i) => {
          const a = answers[i];
          const cls = [styles.item, i === currentIndex ? styles.current : '', a === null ? '' : a.correct ? styles.answered : styles.wrong].join(' ');
          return (
            <button
              key={q.id}
              className={cls}
              aria-current={i === currentIndex}
              aria-label={`Question ${i + 1}`}
              onClick={() => onJump(i)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
