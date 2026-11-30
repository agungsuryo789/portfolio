import { Link } from "react-router-dom";

import { posts } from "@/data/posts";

const Writing = () => (
  <section className="py-8">
    <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-stone-400 dark:text-stone-500">
      Writing
    </h2>
    <ul className="flex flex-col">
      {posts.map((post) => (
        <li key={post.path}>
          <Link
            to={post.path}
            className="group flex flex-col gap-1 border-b border-dotted border-stone-300 py-4 dark:border-stone-700"
          >
            <span className="flex items-baseline justify-between gap-4">
              <span className="font-bold text-stone-800 group-hover:underline dark:text-stone-200">
                {post.title}
              </span>
              <span className="font-mono text-xs text-stone-400 dark:text-stone-500">
                {post.date}
              </span>
            </span>
            <span className="text-sm text-stone-500 dark:text-stone-400">
              {post.excerpt}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default Writing;
