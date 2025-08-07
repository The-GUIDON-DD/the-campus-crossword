export default function DayCard({
  day,
  theme,
  icon,
}: {
  day: number;
  theme: string;
  icon: string;
}) {
  return (
    <article className="w-60 rounded-2xl bg-primary/50 backdrop-blur-sm shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] hover:bg-[rgba(28,68,128,0.8)] p-5 duration-300 ease-in-out">
      <h1 className="w-full text-center py-2 uppercase font-display text-5xl">
        Day {day + 1}
      </h1>
      <h2 className="w-full text-center pb-5 font-display text-2xl whitespace-pre-wrap">
        {theme}
      </h2>
      <img
        src={icon}
        alt=""
        className="h-30 w-full object-contain object-center"
      />
    </article>
  );
}
