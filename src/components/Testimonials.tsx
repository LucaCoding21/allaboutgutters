"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "They installed hidden gutters on our craftsman home and you genuinely cannot tell they're there. The attention to detail was unreal — they even color-matched the fascia trim.",
    name: "Sarah Mitchell",
    role: "Homeowner, Maple Ridge",
    rating: 5,
  },
  {
    quote:
      "Best gutter company we've ever worked with. Showed up on time, explained everything, fair price, and the gutters look incredible. Already referred them to three neighbors.",
    name: "James Rodriguez",
    role: "Homeowner, Cedar Park",
    rating: 5,
  },
  {
    quote:
      "After years of neglecting our gutters, they came out, cleaned everything, repaired two damaged sections, and had it done in a single afternoon. Wish we'd called sooner.",
    name: "Maria Langston",
    role: "Homeowner, Willowbrook",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden border-t border-foreground/[0.04] bg-white py-[clamp(5rem,12vw,10rem)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.1] tracking-[-0.03em]">
              Hear it from our
              <br />
              <span className="text-accent">homeowners</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-muted">
                4.9 average from 200+ reviews
              </span>
            </div>
          </Reveal>
        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.12,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-foreground/[0.04] p-8 transition-all duration-500 hover:border-foreground/[0.08] hover:shadow-lg hover:shadow-foreground/[0.02] lg:p-10"
            >
              {/* Stars */}
              <div>
                <div className="mb-6 flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-[16px] leading-[1.7] text-foreground/80">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              {/* Author */}
              <div className="mt-8 flex items-center gap-4 border-t border-foreground/[0.04] pt-6">
                {/* Avatar placeholder */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/[0.08]">
                  <span className="text-sm font-bold text-accent">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-[12px] text-muted">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
