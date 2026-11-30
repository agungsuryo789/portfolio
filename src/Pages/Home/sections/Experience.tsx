import { Timeline } from "@/components/ui/timeline";

import DottedLink from "@/Components/UI/DottedLink";

import { experience } from "@/data/experience";

const Experience = () => (
  <section className="py-8">
    <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-stone-400 dark:text-stone-500">
      Experience
    </h2>
    <Timeline
      data={experience.map((entry) => ({
        title: entry.company,
        content: (
          <div className="pb-10">
            <p className="text-base font-bold text-stone-800 dark:text-stone-200">
              {entry.role}
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-stone-400 dark:text-stone-500">
              {entry.period}
            </p>
            <DottedLink
              href={entry.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm"
            >
              {entry.companyUrl.replace("https://", "")}
            </DottedLink>
          </div>
        ),
      }))}
    />
  </section>
);

export default Experience;
