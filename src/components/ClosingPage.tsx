function ClosingPage() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <div className="flex gap-5 text-black text-left border-2 border-[#FCD666] rounded-2xl">
        <div className="bg-[#FCD666] rounded-xl px-25 py-15 gap-2 flex flex-col items-left m-4 w-200 shadow-sm text-center">
          <p className="font-bold mb-8 text-4xl">Good job, Atenean!</p>
          <p className="text-[1.75rem]">
            That's a wrap for Day 1 of the: The Campus Crossword. You've
            unlocked key terms that are commonly used in both academic and
            campus slang. Now you are one step closer to mastering the Atenean
            slang! Comeback tomorrow for a new crossword to challenge your
            skills and put your knowledge to the test.
          </p>
        </div>
      </div>
      <button className="bg-primary text-white py-1 rounded-sm mt-12 w-60">
        View Score
      </button>
    </div>
  );
}

export default ClosingPage;
