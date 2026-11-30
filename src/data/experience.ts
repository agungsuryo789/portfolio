export interface ExperienceEntry {
  role: string;
  company: string;
  logo: string;
  period: string;
}

export const experience: ExperienceEntry[] = [
  {
    role: "Software Developer",
    company: "SoftwareSeni",
    logo: "/portfolio/logos/softwareseni.svg",
    period: "December 2024 - December 2025",
  },
  {
    role: "Frontend Developer",
    company: "CODR",
    logo: "/portfolio/logos/codr.svg",
    period: "February 2022 - August 2024",
  },
  {
    role: "Frontend Developer",
    company: "Sindata",
    logo: "/portfolio/logos/sindata.svg",
    period: "September 2021 - February 2022",
  },
  {
    role: "Web Developer",
    company: "Solusi Digital",
    logo: "/portfolio/logos/solusidigital.svg",
    period: "February 2020 - November 2020",
  },
];
