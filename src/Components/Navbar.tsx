import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { IconBrandGithub, IconMoon, IconSun } from "@tabler/icons-react";

import { ThemeContext } from "./utils/theme-context";

const links = [
  { to: "/", label: "home" },
  { to: "/projects", label: "projects" },
  { to: "/blog", label: "writing" },
];

const iconClass =
  "text-stone-500 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100";

const Navbar = () => {
  const { toggleDarkMode } = useContext(ThemeContext);
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const onToggleTheme = () => {
    toggleDarkMode();
    setDark((value) => !value);
  };

  return (
    <header className="sticky top-0 z-10 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur dark:border-stone-800/70 dark:bg-stone-950/80">
      <nav className="mx-auto flex w-full max-w-2xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="text-base font-bold tracking-tight text-stone-900 dark:text-stone-100"
        >
          Agung Suryo
        </Link>
        <div className="flex items-center gap-5">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-mono text-xs uppercase tracking-widest text-stone-500 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com/agungsuryo789"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className={iconClass}
          >
            <IconBrandGithub size={18} stroke={1.5} />
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className={iconClass}
          >
            {dark ? (
              <IconSun size={18} stroke={1.5} />
            ) : (
              <IconMoon size={18} stroke={1.5} />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
