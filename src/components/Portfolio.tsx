"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Reveal from "./Reveal";

const projects = [
  {
    image:
      "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=900&q=80",
    title: "Modern Craftsman",
    location: "Maple Ridge",
    service: "Hidden Gutters",
  },
  {
    image:
      "https://images.unsplash.com/photo-1567617162696-68cb1fc49343?auto=format&fit=crop&w=900&q=80",
    title: "Contemporary Build",
    location: "Cedar Park",
    service: "Full Installation",
  },
  {
    image:
      "https://images.unsplash.com/photo-1666004095305-300183c896ed?auto=format&fit=crop&w=900&q=80",
    title: "Glass Front Residence",
    location: "Willowbrook",
    service: "Hidden Gutters",
  },
  {
    image:
      "https://images.unsplash.com/photo-1742657412680-34071a591862?auto=format&fit=crop&w=900&q=80",
    title: "Classic Revival",
    location: "Oakdale",
    service: "Gutter Replacement",
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-background py-[clamp(5rem,12vw,10rem)]"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.1] tracking-[-0.03em]">
              Recent projects
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[350px] text-base leading-relaxed text-muted">
              Every home is different. Every gutter system is custom. Here are a
              few of our recent installations.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Horizontal scroll gallery */}
      <motion.div style={{ x }} className="flex gap-5 px-6 lg:px-12">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.1,
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group w-[clamp(300px,40vw,500px)] shrink-0"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 80vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Hover overlay info */}
              <div className="absolute inset-x-0 bottom-0 translate-y-4 p-8 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                <span className="mb-2 inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-white/80 backdrop-blur-sm">
                  {project.service}
                </span>
                <h3 className="text-xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-white/60">
                  {project.location}
                </p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.4,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex w-[clamp(300px,40vw,500px)] shrink-0 items-center justify-center"
        >
          <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-foreground/[0.1] px-12 text-center">
            <p className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] text-foreground/20">
              Your home
              <br />
              could be next.
            </p>
            <a
              href="/book"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              Get Started
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
