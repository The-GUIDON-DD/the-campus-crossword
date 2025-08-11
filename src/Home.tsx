import { Link } from "react-router";
import { getDay } from "./utils/utils";

export default function Home() {
  return (
    <>
      <section className="size-full flex justify-center md:justify-end items-start">
        <section className="h-full w-full md:w-7/12 flex flex-col items-center justify-start text-white text-center">
          <img src="/assets/LogoLight.png" className="mb-7 h-8" alt="" />
          <h1 className="uppercase font-display text-7xl text-center text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-semibold">
            BLUE-LINGO
          </h1>
          <h2 className="capitalize font-display text-6xl text-center text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-medium">
            The Campus Crossword
          </h2>
          <section className="mt-5 w-8/12 min-h-5/12 flex flex-col items-center justify-center gap-4 text-center font-footer text-shadow-[0_2px_15px_rgba(8,25,63,0.3)]">
            <p>Hey Ateneans!</p>
            <p>
              Adapting to a diverse environment while catching up with school
              lingo can be one of the most challenging parts of college life.
              Refresh and learn your campus ABCs through Vantage Magazine’s
              crossword puzzles, curated for and about the Ateneo.
            </p>
            <p>
              Freshman or not, challenge and ask yourself:
              <br />
              <strong>how well do you really know our Blue-lingo?</strong>
            </p>
          </section>
          <section className="w-full mt-5 flex flex-col items-center font-footer gap-y-5 gap-x-2">
            <Link to={`/game/${getDay()}`}>
              <p className="px-7 py-2 rounded-full bg-[rgba(28,68,128,0.5)] hover:bg-[rgba(28,68,128,0.8)] shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] duration-300 ease-in-out backdrop-blur-sm hover:text-white">
                Play Today's Crossword
              </p>
            </Link>
            <section className="flex gap-2">
              <Link to="/archives">
                <p className="px-7 py-2 rounded-full border-white border bg-transparent shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] hover:text-white hover:bg-[rgba(146,146,146,0.7)] duration-300 ease-in-out backdrop-blur-sm">
                  See All Games
                </p>
              </Link>
              <Link to="/instructions">
                <p className="px-7 py-2 rounded-full border-white border bg-transparent shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] hover:text-white hover:bg-[rgba(146,146,146,0.7)]  duration-300 ease-in-out backdrop-blur-sm">
                  How To Play
                </p>
              </Link>
            </section>
          </section>
        </section>
      </section>
    </>
  );
}
