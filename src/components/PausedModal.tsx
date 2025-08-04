export default function PausedModal({ startTimer }) {
  return (
    <div className="absolute w-screen h-full bg-transparent flex py-20 justify-center z-10 backdrop-blur-xs backdrop-grayscale-25 right-5">
      <article className="w-1/2 h-8/12 rounded-2xl border-2 border-accent p-5">
        <div className="size-full bg-accent flex flex-col gap-15 items-center justify-center rounded-lg shadow-md p-12">
          <h1>Your game is paused.</h1>
          <button
            onClick={startTimer}
            className="bg-primary text-white py-1 px-5 rounded-sm w-8/12"
          >
            Continue
          </button>
        </div>
      </article>
    </div>
  );
}
