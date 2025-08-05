import { CrosswordProvider } from "@jaredreisinger/react-crossword";
import { Outlet, useParams } from "react-router";
import data from "./data/crosswords.json";
import { useEffect, useRef } from "react";
import { IconContext } from "react-icons";
import { FiInstagram } from "react-icons/fi";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter, FaTiktok } from "react-icons/fa6";
import { getDay } from "./utils/utils";
import { useNavigate } from "react-router";

export default function ClosingLayout() {
  const navigate = useNavigate();
  const crosswordRef = useRef(null);
  const { gameIndex } = useParams();
  const game = data[gameIndex].crossword;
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
        <footer className="flex items-center justify-end grow-0 px-4 gap-2 w-screen h-12 py-2 bg-linear-to-l from-[rgba(252,214,102,0.82)] to-primary to-99%">
          <a href="https://vantage.theguidon.com">
            <img className="h-6 pr-0" src="/assets/LogoLight.svg" />
          </a>
          <IconContext.Provider value={{ color: "white", size: "1.2em" }}>
            <a href="https://www.instagram.com/VantMag/">
              <FiInstagram />
            </a>
            <a href="https://www.facebook.com/VantMag/">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com/VantMag/">
              <FaXTwitter />
            </a>
            <a href="https://www.tiktok.com/@vantmag/">
              <FaTiktok />
            </a>
          </IconContext.Provider>
        </footer>
      </div>
    </CrosswordProvider>
  );
}
