import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";

const iconClass =
  "text-stone-500 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100";

const Footer = () => (
  <footer className="mx-auto w-full max-w-2xl px-4 pb-10">
    <div className="flex flex-col items-start justify-between gap-4 border-t border-dotted border-stone-300 pt-6 sm:flex-row sm:items-center dark:border-stone-700">
      <p className="font-mono text-xs text-stone-400 dark:text-stone-500">
        © 2025 Agung Suryo — built by yours truly
      </p>
      <div className="flex gap-4">
        <a
          href="mailto:agungsuryo645@gmail.com"
          aria-label="Email"
          className={iconClass}
        >
          <IconMail size={18} stroke={1.5} />
        </a>
        <a
          href="https://github.com/agungsuryo789"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className={iconClass}
        >
          <IconBrandGithub size={18} stroke={1.5} />
        </a>
        <a
          href="https://www.linkedin.com/in/agungsuryo/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className={iconClass}
        >
          <IconBrandLinkedin size={18} stroke={1.5} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
