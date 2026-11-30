import { Link, useParams } from "react-router-dom";
import { IconArrowLeft, IconExternalLink } from "@tabler/icons-react";

import { projects } from "@/data/projects";

const linkClass =
  "font-mono text-[11px] uppercase tracking-widest text-stone-500 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="py-20 text-center">
        <h1 className="font-mono text-xs uppercase tracking-widest text-stone-400 dark:text-stone-500">
          Project not found
        </h1>
        <Link to="/projects" className={`mt-4 inline-block ${linkClass}`}>
          Back to projects
        </Link>
      </section>
    );
  }

  return (
    <article className="py-10">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-stone-500 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
      >
        <IconArrowLeft size={14} stroke={1.5} />
        All projects
      </Link>

      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
        {project.title}
      </h1>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
        <span>{project.year}</span>
        <span>{project.role}</span>
        <span>{project.stack}</span>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800">
        <img
          src={project.screenshot}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="w-full object-cover object-top"
        />
      </div>

      <div className="mt-8 space-y-5">
        {project.summary.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm leading-7 text-stone-600 dark:text-stone-400"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center gap-2 border-b border-stone-400 pb-0.5 font-mono text-xs uppercase tracking-widest text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900 dark:border-stone-600 dark:text-stone-300 dark:hover:border-stone-100 dark:hover:text-stone-100"
      >
        Visit live site
        <IconExternalLink size={14} stroke={1.5} />
      </a>
    </article>
  );
};

export default ProjectDetail;
