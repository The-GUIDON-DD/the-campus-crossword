import DayCard from "../components/DayCard";
import data from "../data/crosswords.json";
import { NavLink, Link } from "react-router";
import { getDay } from "../utils/utils";

export default function ArchivePage() {
  const daysToShow = getDay() + 1;
  return (
    <section className="size-full flex flex-col items-center justify-center text-white">
      <img src="/assets/LogoLongWhite.svg" alt="" />
      <h1 className="uppercase font-display text-7xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-semibold">
        BLUE-LINGO
      </h1>
      <h2 className="capitalize font-display text-6xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] text-center font-medium">
        The Campus Crossword
      </h2>
      <section className="flex flex-row flex-wrap w-7/12 mt-5 justify-center gap-3">
        {data.map(
          (e, ix) =>
            ix < daysToShow && (
              <NavLink to={`/game/${ix}`}>
                <DayCard
                  day={ix}
                  key={ix}
                  theme={e.theme}
                  icon={`/assets/dayicons/day${ix + 1}.svg`}
                />
              </NavLink>
            ),
        )}
      </section>
      <Link to={`/game/${getDay()}`}>
        <p className="px-7 py-2 rounded-full bg-[rgba(28,68,128,0.5)] hover:bg-[rgba(28,68,128,0.8)] shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] duration-300 ease-in-out backdrop-blur-sm hover:text-white font-footer mt-5">
          Play Today's Crossword
        </p>
      </Link>
      <Link to="/instructions">
        <p className="px-7 py-2 rounded-full border-white border bg-transparent shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] hover:text-white font-footer mt-2 hover:bg-[rgba(146,146,146,0.7)] duration-300 ease-in-out backdrop-blur-sm">
          How To Play
        </p>
      </Link>
    </section>
  );
}
