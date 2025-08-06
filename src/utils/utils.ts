import dayjs from "dayjs";

export function getDay() {
  const day = dayjs().isBefore(dayjs("2025-08-07"))
    ? 0
    : dayjs().diff(dayjs("2025-08-07"), "day");
  return day;
}
