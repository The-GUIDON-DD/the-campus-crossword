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
    <article className="size-full rounded-2xl border-2 border-accent p-5">
      <div className="text-black size-full bg-accent rounded-lg shadow-md p-12">
        <h1 className="w-full text-center pb-5">Day {day + 1}</h1>
        <h2 className="w-full text-center pb-5">{theme}</h2>
        <img
          src={icon}
          alt=""
          className="h-30 w-full object-contain object-center"
        />
      </div>
    </article>
  );
}
