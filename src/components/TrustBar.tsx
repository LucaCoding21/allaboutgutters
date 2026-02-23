"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { number: 15, suffix: "+", label: "Years Experience" },
  { number: 2500, suffix: "+", label: "Homes Protected" },
  { number: 5, suffix: "★", label: "Average Rating" },
  { number: 100, suffix: "%", label: "Licensed & Insured" },
];

export default function TrustBar() {
  return (
    <section className="relative border-y border-foreground/[0.04] bg-white">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-2 gap-0 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.1,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col items-center justify-center py-10 lg:py-14 ${
                i < 3 ? "border-r border-foreground/[0.04]" : ""
              } ${i < 2 ? "max-md:border-b max-md:border-foreground/[0.04]" : ""} ${
                i === 2 ? "max-md:border-r-0" : ""
              }`}
            >
              <span className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] text-foreground">
                <AnimatedNumber target={stat.number} suffix={stat.suffix} />
              </span>
              <span className="mt-1 text-[12px] font-medium tracking-wider uppercase text-muted">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
