import dayjs from "dayjs";

export function getDay() {
  if (dayjs().isBefore(dayjs("2025-08-11"))) {
    return 0;
  }

  const day = dayjs().diff(dayjs("2025-08-11"), "day");
  if (day > 2) {
    return 2;
  }
  return day;
}

export function formatTime(ticks: number) {
  const min = Math.floor(ticks / 60);
  const sec = ticks % 60;
  const minPadded = `${min}`.padStart(2, "0");
  const secPadded = `${sec}`.padStart(2, "0");

  return `${minPadded}:${secPadded}`;
}
