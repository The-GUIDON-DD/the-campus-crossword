import DayCard from "../components/DayCard";
import { useState } from "react";
import CrosswordInstructions from "../components/CrosswordInstructions";
import data from "../data/crosswords.json";
import { Link } from "react-router";

export default function ArchivePage() {
  const [showModal, setShowModal] = useState(false);
  return (
    <section className="size-full flex flex-col px-10 py-5 items-center justify-center gap-8">
      <img className="w-0.8" src="/assets/Logo.svg" alt="" />
      <img className="h-30" src="/assets/title.svg" alt="" />
      <section className="grid grid-cols-3 gap-5 px-10">
        {data.map((e, ix) => (
          <Link to={`/game/${ix}`}>
            <DayCard
              day={ix}
              key={ix}
              theme={e.theme}
              icon={`/assets/dayicons/day${ix}.svg`}
            />
          </Link>
        ))}
      </section>
      <button
        onClick={() => setShowModal(true)}
        className="w-xs bg-primary text-white py-1 px-2 rounded-sm"
      >
        How to Play
      </button>
      {showModal && (
        <div className="absolute inset-0 z-10">
          <CrosswordInstructions onClose={() => setShowModal(false)} />
        </div>
      )}
    </section>
  );
}
