const currentDay = 0;
export function getDay() {
  // this is kind of redundant but its because I don't want to replace it everywhere
  return currentDay;
}

export function formatTime(ticks: number) {
  const min = Math.floor(ticks / 60);
  const sec = ticks % 60;
  const minPadded = `${min}`.padStart(2, "0");
  const secPadded = `${sec}`.padStart(2, "0");

  return `${minPadded}:${secPadded}`;
}
