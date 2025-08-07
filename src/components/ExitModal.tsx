import { IoClose } from "react-icons/io5";
import { Link } from "react-router";

export default function ExitModal({ hideExitModal }) {
  return (
    <div className="absolute w-full h-full bg-transparent flex py-30 justify-center z-10 backdrop-blur-xs backdrop-grayscale-25 right-5">
      <article className="flex flex-col items-center justify-center backdrop-blur-sm shadow-[0_3px_10px_0_rgba(0,0,0,0.2)] w-8/12 max-w-100 max-h-100 gap-1 bg-[rgba(19,62,128,0.5)] rounded-2xl text-white text-center px-4 py-16 relative">
        <button
          onClick={hideExitModal}
          className="absolute right-4 top-4 text-white"
        >
          <IoClose size={28} />
        </button>
        <h1 className="font-display text-5xl mb-12">
          Are you sure you want to exit the game?
        </h1>
        <Link to="/">
          <p className="px-7 py-2 box-border rounded-full bg-[rgba(28,68,128,0.8)] shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] duration-300 ease-in-out backdrop-blur-sm hover:text-white border border-transparent hover:border-white font-body">
            Exit
          </p>
        </Link>
      </article>
    </div>
  );
}
