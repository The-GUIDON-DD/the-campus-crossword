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
    <article className="h-full rounded-2xl bg-[rgba(19,62,128,.5)] backdrop-blur-sm p-5 font-display font-medium text-white hover:text-white">
      <h1 className="w-full text-center text-5xl uppercase pb-5">
        Day {day + 1}
      </h1>
      <h2 className="w-full text-center text-4xl pb-5">{theme}</h2>
      <img
        src={icon}
        alt=""
        className="h-30 w-full object-contain object-center"
      />
    </article>
  );
}
