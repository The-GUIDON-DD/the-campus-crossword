import { CrosswordProvider } from "@jaredreisinger/react-crossword";
import { Outlet, useNavigate, useParams } from "react-router";
import data from "./data/crosswords.json";
import { useRef, useEffect } from "react";
import { getDay } from "./utils/utils";

export default function CrosswordLayout() {
  const navigate = useNavigate();
  const crosswordRef = useRef(null);
  const { gameIndex } = useParams();
  const game = data[gameIndex].crossword;
  if (getDay() < parseInt(gameIndex)) {
    navigate("/");
  }
  useEffect(() => {
    if (getDay() < parseInt(gameIndex)) {
      navigate("/");
    }
  }, []);
  return (
    <CrosswordProvider data={game} ref={crosswordRef}>
      <div className="w-full h-dvh flex flex-col gap-0">
        <main className="text-black w-full flex flex-col items-center grow bg-cover bg-no-repeat bg-[url(/assets/Landing.png)] bg-center">
          <Outlet />
        </main>
        <footer className="flex items-center grow-0 pl-4 w-screen h-8 py-2 bg-linear-to-l from-[rgba(252,214,102,0.82)] to-primary to-99%">
          <p className="w-full text-white text-center font-footer">
            Written by Bree Bernabe and Alekxie Castaños, Designed by Shami
            Sawalha, Developed by Paige Carbonell, Cheska Huang, and Abby
            Montayre
          </p>
        </footer>
      </div>
    </CrosswordProvider>
  );
}
