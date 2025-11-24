import React from 'react';
import styles from './Home.module.css';

export default function Home({ onStart }) {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.flag}>🇳🇬</div>
        <h1 className={styles.title}>Nigerian Quiz Master</h1>
        <p className={styles.subtitle}>Test your knowledge on Nigerian history, culture & more!</p>
        
        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.icon}>✅</span>
            <span>10 Random Questions</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.icon}>⏱️</span>
            <span>30-Second Timer</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.icon}>📊</span>
            <span>Instant Feedback</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.icon}>🎯</span>
            <span>Score Tracking</span>
          </div>
        </div>
        
        <button className={styles.btn} onClick={onStart} aria-label="Start quiz">
          Start Quiz Now!
        </button>
        
        <p className={styles.footer}>
          Learn about Nigeria while having fun! 🇳🇬
        </p>
      </div>
    </div>
  );
}
