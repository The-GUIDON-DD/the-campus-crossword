import { useImperativeHandle, useState, useEffect, forwardRef } from "react";

const Timer = forwardRef(function Timer(_, ref) {
  const [timer, setTimer] = useState(0);
  const [isActive, setActive] = useState(true);
  const [isPaused, setPaused] = useState(false);

  useEffect(() => {
    let interval = null;

    if ((isActive && !isPaused) || interval == null) {
      interval = setInterval(() => {
        setTimer(timer + 1);
      }, 1000);
    }

    if (isPaused && interval) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, isPaused, timer]);

  function formatTime(ticks: number) {
    const min = Math.floor(ticks / 60);
    const sec = ticks % 60;
    const minPadded = `${min}`.padStart(2, "0");
    const secPadded = `${sec}`.padStart(2, "0");

    return `${minPadded}:${secPadded}`;
  }

  useImperativeHandle(ref, () => {
    return {
      startTimer() {
        setActive(true);
        setPaused(false);
      },
      pauseTimer() {
        setPaused(true);
      },
      resetTimer() {
        setActive(false);
        setPaused(true);
        setTimer(0);
      },
    };
  }, [isActive, isPaused, timer]);

  return (
    <div className="">
      <p>{formatTime(timer)}</p>
    </div>
  );
});

export default Timer;
