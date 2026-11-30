import { Link } from "react-router-dom";
import { IconArrowRight, IconMail } from "@tabler/icons-react";

const cardClass =
  "group flex flex-col gap-1 rounded-xl border border-stone-200 bg-white/60 p-5 transition-colors hover:border-stone-400 dark:border-stone-800 dark:bg-stone-900/40 dark:hover:border-stone-600";

const Cta = () => (
  <section className="grid gap-4 py-8 sm:grid-cols-2">
    <a href="mailto:agungsuryo645@gmail.com" className={cardClass}>
      <IconMail
        size={20}
        stroke={1.5}
        className="mb-2 text-[#286f6c] dark:text-teal-400"
      />
      <span className="font-bold text-stone-900 dark:text-stone-100">
        Hire me
      </span>
      <span className="text-sm text-stone-500 dark:text-stone-400">
        Full-stack product work, contract or full-time.
      </span>
      <span className="mt-3 font-mono text-xs uppercase tracking-widest text-stone-400 transition-colors group-hover:text-[#286f6c] dark:group-hover:text-teal-400">
        get in touch →
      </span>
    </a>
    <Link to="/projects" className={cardClass}>
      <IconArrowRight
        size={20}
        stroke={1.5}
        className="mb-2 text-[#286f6c] dark:text-teal-400"
      />
      <span className="font-bold text-stone-900 dark:text-stone-100">
        Selected work
      </span>
      <span className="text-sm text-stone-500 dark:text-stone-400">
        Four shipped projects, 2025.
      </span>
      <span className="mt-3 font-mono text-xs uppercase tracking-widest text-stone-400 transition-colors group-hover:text-[#286f6c] dark:group-hover:text-teal-400">
        case studies →
      </span>
    </Link>
  </section>
);

export default Cta;
