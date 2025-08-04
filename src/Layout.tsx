import { CrosswordProvider } from "@jaredreisinger/react-crossword";
import { Outlet } from "react-router";
import data from "./data/crosswords.json";
import { useRef } from "react";
import dayjs from "dayjs";

export default function Layout() {
  const crosswordRef = useRef(null);
  const day = dayjs().isBefore(dayjs("2025-08-05"))
    ? 0
    : dayjs().diff(dayjs("2025-08-05"), "day");
  const game = data[day].crossword;
  return (
    <CrosswordProvider data={game} ref={crosswordRef}>
      <div className="w-full h-dvh flex flex-col gap-0">
        <main className="text-black w-full flex flex-col items-center grow bg-cover bg-no-repeat bg-[url(/assets/Landing.svg)] bg-center">
          <Outlet />
        </main>
        <footer className="flex items-center grow-0 pl-4 w-screen h-8 py-2 bg-linear-to-l from-[rgba(252,214,102,0.82)] to-primary to-99%">
          <p className="text-white">
            Written by Bree Bernabe and Alekxie Castaños, Designed by Shami
            Sawalha, Developed by Paige Carbonell, Cheska Huang, and Abby
            Montayre
          </p>
        </footer>
      </div>
    </CrosswordProvider>
  );
}
