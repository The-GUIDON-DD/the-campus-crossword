import { useImperativeHandle, useState, useEffect } from "react";

export default function Timer({ ref }) {
  const [timer, setTimer] = useState(0);
  const [isActive, setActive] = useState(false);
  const [isPaused, setPaused] = useState(true);

  useEffect(() => {
    let interval = null;

    if (isActive && !isPaused) {
      interval = setInterval(() => {
        setTimer(timer + 1);
      }, 1000);
    }

    if (isPaused) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, isPaused, timer]);

  function startTimer() {
    setActive(true);
    setPaused(false);
  }

  function pauseTimer() {
    setPaused(true);
  }

  function resetTimer() {
    setActive(false);
    setPaused(true);
    setTimer(0);
  }

  function formatTime(ticks) {
    const min = Math.floor(ticks / 60);
    const sec = ticks % 60;
    const minPadded = `${min}`.padStart(2, "0");
    const secPadded = `${sec}`.padStart(2, "0");

    return `${minPadded}:${secPadded}`;
  }

  useImperativeHandle(ref, () => {
    return {
      startTimer,
      pauseTimer,
      resetTimer,
    };
  }, [isActive, isPaused, timer]);

  return (
    <div>
      <p>{formatTime(timer)}</p>
    </div>
  );
}
