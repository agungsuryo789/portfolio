import { TextGenerateEffect } from "@/components/ui/text-generate-effect";

import DottedLink from "@/Components/UI/DottedLink";

const BIO =
  "Full-stack developer with 3+ years of experience working across React.js, Next.js, APIs, and relational databases, turning real business requirements into reliable, production-ready web applications.";

const Hero = () => (
  <section className="pb-4 pt-16">
    <h1 className="text-4xl font-black tracking-tight text-stone-900 dark:text-stone-100 sm:text-5xl">
      Hi, I&apos;m Agung.
    </h1>
    <TextGenerateEffect
      words={BIO}
      className="mt-2 font-normal text-stone-600 dark:text-stone-400"
    />
    <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
      <DottedLink
        href="https://drive.google.com/file/d/1v17GWuNlippZbQkw7AUdLfrT-YsIGcel/view?usp=sharing"
        target="_blank"
        rel="noreferrer"
      >
        resume
      </DottedLink>
      <DottedLink href="mailto:agungsuryo645@gmail.com">email</DottedLink>
      <DottedLink
        href="https://www.linkedin.com/in/agungsuryo/"
        target="_blank"
        rel="noreferrer"
      >
        linkedin
      </DottedLink>
    </p>
  </section>
);

export default Hero;
