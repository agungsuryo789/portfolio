import { experience } from "@/data/experience";

const Experience = () => (
  <section className="py-8">
    <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-stone-400 dark:text-stone-500">
      Experience
    </h2>

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {experience.map((entry) => (
        <div
          key={entry.company}
          className="group flex items-center gap-4 rounded-xl p-4 transition duration-300 hover:-translate-y-1 hover:shadow-md dark:border-stone-800 dark:hover:border-stone-700"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-stone-50 p-2 transition-transform duration-300 group-hover:scale-105 dark:border-stone-800 dark:bg-stone-900">
            <img
              src={entry.logo}
              alt={`${entry.company} logo`}
              loading="lazy"
              className="h-full w-full"
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-stone-800 dark:text-stone-200">
              {entry.company}
            </h3>
            <p className="mt-1 font-mono text-[11px] leading-5 uppercase tracking-wider text-stone-400 dark:text-stone-500">
              {entry.role}
            </p>
            <span className="mt-1 font-mono text-[11px] leading-5 uppercase tracking-wider text-stone-400 dark:text-stone-500">
              {entry.period}
            </span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Experience;
