import { Link } from "react-router-dom";

import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

import { projects } from "@/data/projects";

const spans = [
  "md:col-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
];

const Work = () => (
  <section className="py-8">
    <h2 className="mb-6 font-mono text-xs uppercase tracking-widest text-stone-400 dark:text-stone-500">
      Selected work
    </h2>
    <BentoGrid className="md:auto-rows-[15rem]">
      {projects.map((project, index) => (
        <BentoGridItem
          key={project.slug}
          className={spans[index]}
          header={
            <Link
              to={`/projects#${project.slug}`}
              className="block min-h-0 flex-1 overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800"
            >
              <img
                src={project.screenshot}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition duration-300 group-hover/bento:scale-105"
              />
            </Link>
          }
          title={
            <Link
              to={`/projects#${project.slug}`}
              className="hover:underline"
            >
              {project.title}
            </Link>
          }
          description={
            <span className="font-mono text-[11px] uppercase tracking-wider">
              {project.year} · {project.stack}
            </span>
          }
        />
      ))}
    </BentoGrid>
  </section>
);

export default Work;
