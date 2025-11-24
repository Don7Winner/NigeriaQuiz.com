import React, { useEffect, useState, useRef } from 'react';
import styles from './Timer.module.css';

export default function Timer({ seconds, onExpire, resetKey }) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const expiredRef = useRef(false);

  useEffect(() => {
    setTimeLeft(seconds);
    expiredRef.current = false;
  }, [seconds, resetKey]);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (!expiredRef.current) {
        expiredRef.current = true;
        onExpire();
      }
      return;
    }

    const id = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [timeLeft, onExpire]);

  const pct = Math.max(0, (timeLeft / seconds) * 100);

  return (
    <div className={styles.timer} aria-live="polite">
      <div className={styles.bar} aria-hidden="true">
        <div className={styles.inner} style={{ width: `${pct}%` }} />
      </div>
      <div className={styles.timeText}>{timeLeft}s</div>
    </div>
  );
}
