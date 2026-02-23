"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, Ruler, Wrench } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Free Inspection",
    description:
      "We visit your home, assess your gutter system, and identify exactly what needs attention. No cost, no pressure.",
  },
  {
    number: "02",
    icon: Ruler,
    title: "Custom Proposal",
    description:
      "You receive a detailed plan with transparent pricing. Every line item explained. No surprises on install day.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Expert Installation",
    description:
      "Our trained crew handles everything. Precision measurements, quality materials, clean jobsite. Done right, done fast.",
  },
];

export default function Process() {
  return (
    <section className="relative bg-background py-[clamp(5rem,12vw,10rem)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 text-center md:mb-20">
          <Reveal>
            <span className="mb-4 inline-block text-[12px] font-medium tracking-[0.2em] uppercase text-muted">
              How It Works
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mx-auto max-w-[600px] text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.1] tracking-[-0.03em]">
              Three steps to a{" "}
              <span className="text-accent">protected home</span>
            </h2>
          </Reveal>
        </div>

        {/* Steps */}
        <div className="relative grid gap-6 md:grid-cols-3 md:gap-4 lg:gap-6">
          {/* Connecting line (desktop) */}
          <div className="pointer-events-none absolute top-[72px] left-[calc(16.67%+12px)] right-[calc(16.67%+12px)] hidden h-px bg-foreground/[0.06] md:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.15,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative rounded-2xl border border-foreground/[0.04] bg-white p-8 transition-all duration-500 hover:border-foreground/[0.08] hover:shadow-lg hover:shadow-foreground/[0.02] lg:p-10"
            >
              {/* Step number + icon */}
              <div className="mb-8 flex items-center justify-between">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/[0.06] transition-colors duration-500 group-hover:bg-accent/[0.1]">
                  <step.icon
                    size={24}
                    className="text-accent"
                    strokeWidth={1.8}
                  />
                </div>
                <span className="text-[48px] font-bold leading-none tracking-[-0.04em] text-foreground/[0.04] transition-colors duration-500 group-hover:text-foreground/[0.08]">
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold tracking-[-0.01em] text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
