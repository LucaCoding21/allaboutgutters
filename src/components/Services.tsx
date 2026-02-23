"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

const services = [
  {
    number: "01",
    title: "Hidden Gutters",
    description:
      "Seamless protection that disappears into your roofline. The premium choice for homeowners who refuse to compromise on aesthetics.",
    href: "/hidden-gutters",
    image:
      "https://images.unsplash.com/photo-1567617162696-68cb1fc49343?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dark: false,
  },
  {
    number: "02",
    title: "Gutter Cleaning",
    description:
      "Regular maintenance that prevents costly water damage. We clear debris, flush downspouts, and inspect every inch.",
    href: "/cleaning-repair",
    image:
      "https://images.unsplash.com/photo-1498847559558-1e4b1a7f7a2f?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dark: false,
  },
  {
    number: "03",
    title: "Gutter Repair",
    description:
      "Sagging sections, leaky joints, damaged fascia. We diagnose fast and fix it right — the first time.",
    href: "/cleaning-repair",
    image:
      "https://images.unsplash.com/photo-1635424825057-7fb6dcd651ef?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dark: false,
  },
  {
    number: "04",
    title: "New Installation",
    description:
      "Custom-measured, precision-installed gutters built for your home and built to last. New construction or full replacement.",
    href: "/services",
    image:
      "https://images.unsplash.com/photo-1681049400158-0ff6249ac315?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    dark: true,
  },
];

export default function Services() {
  return (
    <section className="relative bg-background py-[clamp(5rem,12vw,10rem)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.1] tracking-[-0.03em]">
              What We Do
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[380px] text-base leading-relaxed text-muted">
              From invisible gutter systems to same-day repairs, we handle every
              detail so you never think about gutters again.
            </p>
          </Reveal>
        </div>

        {/* Bento Grid */}
        <div className="grid auto-rows-[minmax(300px,1fr)] grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: i * 0.1,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`${service.featured ? "md:col-span-1 md:row-span-2" : ""} ${
                i === 3 ? "md:col-span-2" : ""
              }`}
            >
              <Link href={service.href} className="group block h-full">
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-xl hover:shadow-foreground/[0.04]">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes={
                        service.featured || i === 3
                          ? "(max-width: 768px) 100vw, 66vw"
                          : "(max-width: 768px) 100vw, 33vw"
                      }
                    />
                    {/* Gradient overlay */}
                    <div
                      className={`absolute inset-0 ${
                        service.dark
                          ? "bg-gradient-to-t from-black/80 via-black/40 to-black/20"
                          : "bg-gradient-to-t from-black/70 via-black/25 to-black/5"
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <div className="relative flex h-full flex-col justify-between p-8 lg:p-10">
                    {/* Top — Number + Arrow */}
                    <div className="flex items-start justify-between">
                      <span className="text-[13px] font-medium tracking-wider text-white/40">
                        {service.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all duration-400 group-hover:bg-white/20 group-hover:scale-110">
                        <ArrowUpRight
                          size={18}
                          className="text-white/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                    </div>

                    {/* Bottom — Title + Description */}
                    <div className="mt-auto pt-12">
                      <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-bold tracking-[-0.02em] text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-[400px] text-[15px] leading-relaxed text-white/60">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
