import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const DottedLink = ({
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a
    className={cn(
      "text-inherit underline decoration-stone-400 decoration-dotted underline-offset-4 transition-colors hover:decoration-solid hover:decoration-[#286f6c] dark:decoration-stone-500",
      className,
    )}
    {...props}
  />
);

export default DottedLink;
