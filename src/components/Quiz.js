import React, { useEffect, useMemo, useState, useCallback } from 'react';
import QUESTIONS from '../data/questions';
import QuestionCard from './QuestionCard';
import Timer from './Timer';
import NavMenu from './NavMenu';
import ScoreScreen from './ScoreScreen';
import styles from './Quiz.module.css';

const PICK = 10;
const DURATION = 30;

function pickRandom(arr, n) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

export default function Quiz() {
  const [questions] = useState(() => pickRandom(QUESTIONS, PICK));
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(() => Array(PICK).fill(null));
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  useEffect(() => {
    setSelected(answers[current] ? answers[current].choice : null);
    setShowAnswer(!!answers[current]);
  }, [current, answers]);

  const handleSelect = idx => {
    if (showAnswer) return;
    setSelected(idx);
  };

  const persistAnswer = useCallback((choice, byTimeout = false) => {
    setAnswers(prev => {
      const copy = prev.slice();
      const correct = choice === questions[current].answer;
      if (copy[current] == null) {
        if (correct) setScore(s => s + 1);
      } else {
        // if re-answering, adjust score
        if (copy[current].choice !== choice) {
          if (copy[current].correct) setScore(s => s - 1);
          if (correct) setScore(s => s + 1);
        }
      }
      copy[current] = { choice, correct, byTimeout };
      return copy;
    });
    setShowAnswer(true);
  }, [current, questions]);

  const handleSubmit = () => {
    if (selected == null) return;
    persistAnswer(selected, false);
  };

  const handleExpire = () => {
    if (!showAnswer) {
      persistAnswer(null, true);
      // move to next or finish
      setTimeout(() => {
        if (current < questions.length - 1) {
          setCurrent(c => c + 1);
          setTimerKey(k => k + 1);
        } else {
          setQuizCompleted(true);
        }
      }, 700);
    }
  };

  const next = () => {
    if (!showAnswer) return;
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
      setTimerKey(k => k + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(c => c - 1);
      setTimerKey(k => k + 1);
    }
  };

  const jumpTo = (i) => {
    setCurrent(i);
    setTimerKey(k => k + 1);
  };

  const retake = () => {
    window.location.reload();
  };

  const q = questions[current];

  const answersMemo = useMemo(() => answers, [answers]);

  if (quizCompleted) {
    return (
      <div className={styles.container}>
        <ScoreScreen score={score} total={questions.length} onRetake={retake} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.title}>Quick Naija Quiz — {current + 1}/{questions.length}</div>
        <Timer seconds={DURATION} onExpire={handleExpire} resetKey={timerKey} />
      </div>
      <div className={styles.main}>
        <div className={styles.content}>
          <QuestionCard q={q} selected={selected} onSelect={handleSelect} showAnswer={showAnswer} />
          <div className={styles.controls} style={{ marginTop: '0.75rem' }}>
            <button onClick={prev} aria-label="Previous question">Previous</button>
            <button onClick={handleSubmit} aria-label="Submit answer">Submit</button>
            <button onClick={next} aria-label="Next question">Next</button>
          </div>
        </div>
        <aside className={styles.sidebar}>
          <NavMenu questions={questions} currentIndex={current} answers={answersMemo} onJump={jumpTo} />
        </aside>
      </div>
    </div>
  );
}
