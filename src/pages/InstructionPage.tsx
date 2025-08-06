import CrosswordInstructions from "../components/CrosswordInstructions";

export default function InstructionPage() {
  return (
    <>
      <section className="size-full flex items-start justify-center lg:justify-end">
        <section className="h-full w-full flex flex-col md:w-7/12 items-center justify-start text-white text-center">
          <img src="/assets/LogoLight.png" className="mb-7 h-8" alt="" />
          <h1 className="uppercase font-display text-7xl text-center text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-medium">
            BLUE-LINGO
          </h1>
          <h2 className="capitalize font-display text-6xl text-center text-shadow-[0_2px_15px_rgba(8,25,63,0.3)] font-medium">
            The Campus Crossword
          </h2>
          <CrosswordInstructions />
        </section>
      </section>
    </>
  );
}
