"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import Reveal from "./Reveal";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-foreground py-[clamp(5rem,14vw,10rem)]">
      {/* Gradient accents */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-accent/[0.05] blur-[180px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[300px] w-[300px] rounded-full bg-accent/[0.03] blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 text-center lg:px-12">
        <Reveal>
          <span className="mb-6 inline-block text-[12px] font-medium tracking-[0.2em] uppercase text-white/25">
            Ready to get started?
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mx-auto max-w-[700px] text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white">
            Your home deserves
            <br />
            <span className="text-accent">better gutters</span>.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-[480px] text-lg leading-relaxed text-white/40">
            Book your free inspection today. No pressure, no obligation — just
            honest advice from people who care about your home.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/book"
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-10 py-4.5 text-[15px] font-semibold text-white transition-all duration-400 hover:bg-accent-dark hover:shadow-xl hover:shadow-accent/25 hover:-translate-y-0.5"
            >
              Book Your Free Estimate
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <a
              href="tel:+15551234567"
              className="group inline-flex items-center gap-3 rounded-full border border-white/[0.1] px-8 py-4.5 text-[15px] font-semibold text-white/70 transition-all duration-300 hover:border-white/[0.2] hover:text-white"
            >
              <Phone size={16} />
              (555) 123-4567
            </a>
          </div>
        </Reveal>

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-10 text-[13px] text-white/20"
        >
          Free estimates &middot; Licensed &amp; insured &middot; Same-week
          availability
        </motion.p>
      </div>
    </section>
  );
}
