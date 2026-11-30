import DottedSeparator from "@/Components/UI/DottedSeparator";

import Cta from "../sections/Cta";
import Experience from "../sections/Experience";
import Hero from "../sections/Hero";
import Stack from "../sections/Stack";
import Work from "../sections/Work";
import Writing from "../sections/Writing";

const LayoutMain = () => (
  <>
    <Hero />
    <Cta />
    <DottedSeparator />
    <Work />
    <DottedSeparator />
    <Experience />
    <DottedSeparator />
    <Stack />
    <DottedSeparator />
    <Writing />
  </>
);

export default LayoutMain;
