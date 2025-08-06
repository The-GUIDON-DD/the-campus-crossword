import CrosswordInstructions from "../components/CrosswordInstructions";

export default function InstructionPage() {
  return (
    <>
      <section className="size-full flex flex-col px-25 py-2 items-end justify-center">
        <section className="flex flex-col text-center w-lg gap-4">
          <img className="w-0.8 mb-5" src="/assets/Logo.svg" alt="" />
          <img className="w-0.8" src="/assets/title.svg" alt="" />
        </section>
        <section>
          <CrosswordInstructions />
        </section>
      </section>
    </>
  );
}
