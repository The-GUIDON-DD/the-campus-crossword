import dayjs from "dayjs";

export function getDay() {
  const day = dayjs().isBefore(dayjs("2025-08-07"))
    ? 0
    : dayjs().diff(dayjs("2025-08-07"), "day");
  return day;
}

export function formatTime(ticks: number) {
  const min = Math.floor(ticks / 60);
  const sec = ticks % 60;
  const minPadded = `${min}`.padStart(2, "0");
  const secPadded = `${sec}`.padStart(2, "0");

  return `${minPadded}:${secPadded}`;
}
