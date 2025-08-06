import { Link } from "react-router";
import CrosswordInstructions from "../components/CrosswordInstructions";

export default function InstructionPage() {
  return (
    <>
      <section className="size-full flex flex-col px-25 py-2 items-center justify-center">
        <img className="w-0.8 mb-5" src="/assets/Logo.svg" alt="" />
        <img className="w-0.8" src="/assets/title.svg" alt="" />
        <section className="flex flex-col text-center w-lg gap-4">
          <p>Hey Ateneans!</p>
          <p>
            Adapting to a diverse environment while catching up with school
            lingo can be one of the most challenging parts of college life.
            Refresh and learn your campus ABCs through Vantage Magazine's
            crossword puzzles, curated for and about the Ateneo.
          </p>
          <p>
            Freshman or not, challenge and ask yourself: how well do you really
            know our Blue-lingo?
          </p>
        </section>
        <section>
          <CrosswordInstructions />
        </section>
      </section>
    </>
  );
}
