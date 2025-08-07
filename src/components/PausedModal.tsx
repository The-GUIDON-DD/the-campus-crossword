export default function PausedModal({ startTimer }) {
  return (
    <div className="absolute w-full h-full bg-transparent flex py-30 justify-center z-10 backdrop-blur-xs backdrop-grayscale-25 right-5">
      <article className="flex flex-col items-center justify-center backdrop-blur-sm shadow-[0_3px_10px_0_rgba(0,0,0,0.2)] w-8/12 max-w-100 max-h-100 gap-1 bg-[rgba(19,62,128,0.5)] rounded-2xl text-white text-center px-4 py-16">
        <h1 className="font-display text-5xl mb-12">Your game is paused.</h1>
        <button
          onClick={startTimer}
          className="px-7 py-2 rounded-full bg-[rgba(28,68,128,0.8)] shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] duration-300 ease-in-out backdrop-blur-sm hover:text-white border border-transparent hover:border-white font-body"
        >
          Continue
        </button>
      </article>
    </div>
  );
}
