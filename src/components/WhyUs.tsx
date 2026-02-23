"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";
import Reveal from "./Reveal";

const values = [
  "Premium materials on every job",
  "Clean jobsite, guaranteed",
  "Transparent pricing — no hidden fees",
  "Warranty-backed craftsmanship",
];

export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-foreground py-[clamp(5rem,14vw,12rem)]">
      {/* Subtle gradient accent */}
      <div className="pointer-events-none absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-accent/[0.06] blur-[200px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left — Image */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main image */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image
                  src="https://images.unsplash.com/photo-1516880967556-b295d8e7b611?auto=format&fit=crop&w=1000&q=80"
                  alt="Professional gutter installation team at work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
              </div>

              {/* Floating stats card */}
              <div className="absolute -right-4 -bottom-6 z-10 rounded-2xl bg-accent px-6 py-5 shadow-2xl shadow-accent/30 lg:-right-8">
                <p className="text-3xl font-bold tracking-tight text-white">
                  15+
                </p>
                <p className="text-[12px] font-medium text-white/70">
                  Years of experience
                </p>
              </div>

              {/* Decorative square */}
              <div className="absolute -top-6 -left-6 -z-10 h-full w-full rounded-3xl border border-white/[0.06]" />
            </div>
          </Reveal>

          {/* Right — Text + Stats */}
          <div className="order-1 flex flex-col justify-center lg:order-2">
            <Reveal>
              <span className="mb-6 inline-block text-[12px] font-medium tracking-[0.2em] uppercase text-white/30">
                Why Homeowners Trust Us
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                We don&apos;t just install gutters.
                <br />
                <span className="text-accent">We protect homes.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[480px] text-lg leading-[1.7] text-white/50">
                Every gutter we install, clean, or repair is treated like
                it&apos;s on our own home. Premium materials, precise
                measurements, and a crew that respects your property.
              </p>
            </Reveal>

            <div className="mt-10 flex flex-col gap-4">
              {values.map((value, i) => (
                <Reveal key={value} delay={0.15 + i * 0.05}>
                  <div className="flex items-center gap-4">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15">
                      <Check
                        size={13}
                        className="text-accent"
                        strokeWidth={3}
                      />
                    </div>
                    <span className="text-[15px] font-medium text-white/70">
                      {value}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Mini stats row */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/[0.06] pt-10">
              {[
                { number: "2,500+", label: "Homes" },
                { number: "4.9★", label: "Rating" },
                { number: "0", label: "Corners Cut" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.3 + i * 0.08,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <p className="text-2xl font-bold tracking-tight text-white lg:text-3xl">
                    {stat.number}
                  </p>
                  <p className="mt-1 text-[12px] font-medium tracking-wider uppercase text-white/25">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
