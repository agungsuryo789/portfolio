import { IconCode } from "@tabler/icons-react";

import { tech } from "@/data/tech";

const Stack = () => (
  <section className="py-8">
    <h2 className="mb-6 font-mono text-xs uppercase tracking-widest text-stone-400 dark:text-stone-500">
      Stack
    </h2>
    <ul className="flex flex-wrap gap-x-6 gap-y-4">
      {tech.map((item) => (
        <li
          key={item.label}
          className="flex items-center gap-2 text-stone-600 dark:text-stone-400"
        >
          {item.icon ? (
            <img
              src={item.icon}
              alt=""
              className={
                "h-5 w-5 grayscale transition duration-200 hover:grayscale-0" +
                (item.invert ? " dark:invert" : "") +
                (item.keepHue ? " dark:hue-rotate-180" : "")
              }
            />
          ) : (
            <IconCode size={20} stroke={1.5} className="text-stone-400" />
          )}
          <span className="font-mono text-xs uppercase tracking-widest">
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default Stack;
