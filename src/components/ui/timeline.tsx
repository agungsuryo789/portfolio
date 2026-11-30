"use client";

import { useScroll, useTransform, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div ref={containerRef} className="w-full">
      <div ref={ref} className="relative pb-4">
        {data.map((item, index) => (
          <div key={index} className="flex justify-start gap-10 pt-10">
            <div className="sticky top-24 z-40 flex max-w-xs shrink-0 items-center self-start md:w-40">
              <div className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full bg-stone-50 dark:bg-stone-950">
                <div className="h-3 w-3 rounded-full border border-stone-300 bg-stone-200 dark:border-stone-700 dark:bg-stone-800" />
              </div>
              <h3 className="hidden pl-10 text-lg font-bold text-stone-700 md:block dark:text-stone-200">
                {item.title}
              </h3>
            </div>
            <div className="relative w-full pl-12 md:pl-0">
              <h3 className="mb-2 block text-lg font-bold text-stone-700 md:hidden dark:text-stone-200">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{ height: height + "px" }}
          className="absolute left-[15px] top-0 w-[2px] overflow-hidden bg-stone-200 [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] dark:bg-stone-800"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-b from-[#286f6c] to-transparent"
          />
        </div>
      </div>
    </div>
  );
};
