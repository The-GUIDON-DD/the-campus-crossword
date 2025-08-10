import { CrosswordProvider } from "@jaredreisinger/react-crossword";
import { Outlet, Link, useOutletContext } from "react-router";
import { IconContext } from "react-icons";
import { FiInstagram } from "react-icons/fi";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter, FaTiktok } from "react-icons/fa6";

export default function ClosingLayout() {
  const { timer } = useOutletContext();
  return (
    <div className="w-full flex flex-col gap-0">
      <main className="text-black w-full flex flex-col items-center grow">
        <section className="flex flex-col items-center justify-center size-full min-h-screen text-white backdrop-blur-xs mt-2">
          <img src="/assets/LogoLight.svg" alt="" />
          <h1 className="uppercase font-display text-5xl md:text-7xl text-center text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-semibold mt-2">
            BLUE-LINGO
          </h1>
          <h2 className="capitalize font-display text-4xl md:text-6xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-medium text-center">
            The Campus Crossword
          </h2>
          <Outlet context={{ timer }} />
          <Link to="/">
            <p className="px-7 py-2 rounded-full border-white border bg-transparent text-white hover:text-white font-footer my-4 hover:bg-[rgba(146,146,146,0.7)] duration-300 ease-in-out backdrop-blur-sm">
              Return to Home
            </p>
          </Link>
        </section>
      </main>
      <footer className="hidden lg:flex items-center justify-end grow-0 px-4 gap-2 w-screen h-12 py-2 bg-[rgba(19,62,128,0.6)] backdrop-blur-xs">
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
  );
}
