import React, { useEffect, useState } from 'react';
import './App.css';

const WORK_DURATION = 25 * 60; // 25 minutes
const BREAK_DURATION = 5 * 60; // 5 minutes

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const paddedSeconds = seconds < 10 ? `0${seconds}` : seconds;
  return `${minutes}:${paddedSeconds}`;
}

function App() {
  const [mode, setMode] = useState('work'); // 'work' | 'break'
  const [secondsLeft, setSecondsLeft] = useState(WORK_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [completedCycles, setCompletedCycles] = useState(0);

  // Update timer
  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 0) return prev - 1;

        // When timer hits zero, switch mode
        setMode((currentMode) => {
          const nextMode = currentMode === 'work' ? 'break' : 'work';

          if (currentMode === 'work') {
            setCompletedCycles((prevCycles) => prevCycles + 1);
          }

          setSecondsLeft(nextMode === 'work' ? WORK_DURATION : BREAK_DURATION);
          return nextMode;
        });

        return prev;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  // Progress percentage
  const totalDuration = mode === 'work' ? WORK_DURATION : BREAK_DURATION;
  const progress = ((totalDuration - secondsLeft) / totalDuration) * 100;

  const handleStartPause = () => {
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setMode('work');
    setSecondsLeft(WORK_DURATION);
    setCompletedCycles(0);
  };

  const handleSkip = () => {
    setIsRunning(false);
    if (mode === 'work') {
      setMode('break');
      setSecondsLeft(BREAK_DURATION);
      setCompletedCycles((prev) => prev + 1);
    } else {
      setMode('work');
      setSecondsLeft(WORK_DURATION);
    }
  };

  const isWorkMode = mode === 'work';

  return (
    <div className="app">
      <div className="card">
        <header className="header">
          <h1 className="title">React Pomodoro Timer</h1>
          <p className="subtitle">
            Focus in {isWorkMode ? 'work' : 'break'} mode. Work smarter, not longer.
          </p>
        </header>

        <main className="main">
          <div className="mode-toggle">
            <button
              className={`pill ${isWorkMode ? 'pill--active' : ''}`}
              onClick={() => {
                setMode('work');
                setSecondsLeft(WORK_DURATION);
                setIsRunning(false);
              }}
            >
              Work
            </button>
            <button
              className={`pill ${!isWorkMode ? 'pill--active' : ''}`}
              onClick={() => {
                setMode('break');
                setSecondsLeft(BREAK_DURATION);
                setIsRunning(false);
              }}
            >
              Break
            </button>
          </div>

          <div className="timer">
            <span className="time">{formatTime(secondsLeft)}</span>
            <span className="timer-label">
              {isWorkMode ? 'Focus time' : 'Relax time'}
            </span>
          </div>

          <div className="progress">
            <div
              className="progress-bar"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="controls">
            <button className="btn btn-primary" onClick={handleStartPause}>
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button className="btn" onClick={handleSkip}>
              Skip
            </button>
            <button className="btn btn-ghost" onClick={handleReset}>
              Reset
            </button>
          </div>

          <div className="stats">
            <span>Completed focus sessions: <strong>{completedCycles}</strong></span>
          </div>
        </main>

        <footer className="footer">
          <p>
            Built with React hooks · Single-page app
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
