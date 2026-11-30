export interface Post {
  title: string;
  date: string;
  excerpt: string;
  path: string;
}

export const posts: Post[] = [
  {
    title: "Coming Soon",
    date: "20.08.2025",
    excerpt:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores deleniti",
    path: "/blog/coming-soon",
  },
];
