export default function PausedModal({ startTimer }) {
  return (
    <div className="absolute w-screen h-full bg-transparent flex justify-center items-center z-10 backdrop-blur-xs backdrop-grayscale-25">
      <div className="w-100 m-5 bg-[rgba(19,62,128,0.5)] backdrop-blur-xs flex flex-col gap-7 items-center justify-center rounded-lg shadow-md p-12 text-3xl text-white font-display">
        <p>Your game is paused.</p>
        <button
          onClick={startTimer}
          className="bg-primary text-white py-1 px-5 rounded-sm w-8/12 text-xl font-body"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
