import CrosswordInstructions from "../components/CrosswordInstructions";

export default function InstructionPage() {
  return (
    <>
      <section className="h-full w-dvw flex items-center justify-center lg:justify-end">
        <section className="h-full flex flex-col items-center justify-center text-white text-center">
          <img src="/assets/LogoLongWhite.svg" alt="" />
          <h1 className="uppercase font-display text-7xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-medium">
            BLUE-LINGO
          </h1>
          <h2 className="capitalize font-display text-6xl text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-medium">
            The Campus Crossword
          </h2>
          <section className="text-left">
            <CrosswordInstructions />
          </section>
        </section>
      </section>
    </>
  );
}
