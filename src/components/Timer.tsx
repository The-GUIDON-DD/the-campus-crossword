import { useImperativeHandle, useState, useEffect, forwardRef } from "react";
import { useOutletContext } from "react-router";
import { formatTime } from "../utils/utils";

const Timer = forwardRef(function Timer(_, ref) {
  const ctx = useOutletContext();
  const timer = ctx.timer;
  const setTimer = ctx.setTimer;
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
    <div>
      <p>{formatTime(timer)}</p>
    </div>
  );
});

export default Timer;
