// app/page.tsx
'use client';

import { useState, useEffect } from 'react';

export default function CountdownTimer() {
  const [minutes, setMinutes] = useState<number>(0);
  const [seconds, setSeconds] = useState<number>(0);
  const [totalSeconds, setTotalSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && totalSeconds > 0) {
      interval = setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            alert('Time\'s up!');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (!isRunning) {
      if (interval) clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, totalSeconds]);

  const startTimer = () => {
    if (totalSeconds === 0) {
      const newTotal = minutes * 60 + seconds;
      if (newTotal > 0) {
        setTotalSeconds(newTotal);
        setIsRunning(true);
        setIsPaused(false);
      }
    } else {
      setIsRunning(true);
      setIsPaused(false);
    }
  };

  const pauseTimer = () => {
    setIsRunning(false);
    setIsPaused(true);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTotalSeconds(0);
    setMinutes(0);
    setSeconds(0);
  };

  const formatTime = (total: number): string => {
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="timer">
      <h1>Countdown Timer</h1>
      <div className="display">{formatTime(totalSeconds)}</div>
      <div className="inputs">
        <label>
          Minutes:
          <input
            type="number"
            value={minutes}
            onChange={(e) => setMinutes(Math.max(0, parseInt(e.target.value) || 0))}
            disabled={isRunning}
            min="0"
          />
        </label>
        <label>
          Seconds:
          <input
            type="number"
            value={seconds}
            onChange={(e) => setSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
            disabled={isRunning}
            min="0"
            max="59"
          />
        </label>
      </div>
      <div className="controls">
        <button onClick={startTimer} disabled={isRunning && !isPaused}>
          {isPaused ? 'Resume' : 'Start'}
        </button>
        <button onClick={pauseTimer} disabled={!isRunning}>Pause</button>
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}