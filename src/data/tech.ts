import iconjs from "../assets/icon dev/js.png";
import iconnext from "../assets/icon dev/nextjs.svg";
import iconreact from "../assets/icon dev/atom.png";
import iconnodejs from "../assets/icon dev/nodejs.png";
import iconpostgre from "../assets/icon dev/postgre.png";
import iconts from "../assets/icon dev/typescript.png";
import iconvue from "../assets/icon dev/vuejs.png";

export interface Tech {
  label: string;
  icon?: string;
  /** Icon is monochrome black; invert it on dark backgrounds. */
  invert?: boolean;
  /** Colored icon: keep its hue while inverting for dark backgrounds. */
  keepHue?: boolean;
}

export const tech: Tech[] = [
  { label: "HTML, CSS" },
  { label: "Javascript", icon: iconjs, invert: true },
  { label: "Typescript", icon: iconts, invert: true },
  { label: "Node JS", icon: iconnodejs, invert: true },
  { label: "ReactJS", icon: iconreact, invert: true },
  { label: "Next JS", icon: iconnext, invert: true },
  { label: "VueJs", icon: iconvue, invert: true, keepHue: true },
  { label: "Postgre SQL", icon: iconpostgre, invert: true },
];
