import { Link } from "react-router-dom";
import { IconArrowUpRight } from "@tabler/icons-react";

import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

import { projects } from "@/data/projects";

const Portfolio = () => (
  <section className="py-10">
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h1 className="font-mono text-xs uppercase tracking-widest text-stone-400 dark:text-stone-500">
        Projects
      </h1>
      <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 dark:text-stone-500">
        {projects.length} selected work
      </span>
    </div>

    <BentoGrid className="gap-4 md:auto-rows-80 md:grid-cols-2">
      {projects.map((project) => (
        <Link
          key={project.slug}
          to={`/projects/${project.slug}`}
          aria-label={`View ${project.title} case study`}
          className="block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
        >
          <BentoGridItem
            className="h-full"
            header={
              <div className="h-40 overflow-hidden rounded-lg border border-stone-200 md:h-auto md:min-h-0 md:flex-1 dark:border-stone-800">
                <img
                  src={project.screenshot}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition duration-300 group-hover/bento:scale-105"
                />
              </div>
            }
            icon={
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 text-stone-400 transition group-hover/bento:border-stone-400 group-hover/bento:text-stone-900 dark:border-stone-700 dark:group-hover/bento:text-stone-100">
                <IconArrowUpRight size={14} stroke={1.5} />
              </span>
            }
            title={project.title}
            description={
              <span className="block font-mono text-[11px] uppercase tracking-wider">
                {project.year} · {project.role} · {project.stack}
              </span>
            }
          />
        </Link>
      ))}
    </BentoGrid>
  </section>
);

export default Portfolio;
