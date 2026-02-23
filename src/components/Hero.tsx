"use client";

import { useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Droplets,
  Wrench,
  HardHat,
  HelpCircle,
  Home,
  Building2,
  Castle,
  Check,
  Star,
  Phone,
} from "lucide-react";

gsap.registerPlugin(useGSAP);

const serviceOptions = [
  { id: "cleaning", label: "Gutter Cleaning", icon: Droplets },
  { id: "installation", label: "Installation", icon: HardHat },
  { id: "repair", label: "Gutter Repair", icon: Wrench },
  { id: "not-sure", label: "Not Sure", icon: HelpCircle },
];

const sizeOptions = [
  { id: "single", label: "Single Story", icon: Home },
  { id: "two", label: "Two Story", icon: Building2 },
  { id: "three-plus", label: "Three+", icon: Castle },
];

const timeOptions = ["Morning", "Afternoon", "Evening"];

const stepVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    homeSize: "",
    name: "",
    phone: "",
    bestTime: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useGSAP(
    () => {
      gsap.set(".hero-badge", { opacity: 0, y: 16 });
      gsap.set(".hero-subtitle", { opacity: 0, y: 24 });
      gsap.set(".hero-actions", { opacity: 0, y: 20 });
      gsap.set(".hero-social", { opacity: 0, y: 16 });
      gsap.set(".hero-form", { opacity: 0, y: 30 });

      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(".hero-badge", {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".hero-line",
          {
            yPercent: 105,
            duration: 1.2,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .to(
          ".hero-subtitle",
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
          "-=0.5"
        )
        .to(
          ".hero-actions",
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.4"
        )
        .to(
          ".hero-social",
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          "-=0.3"
        )
        .to(
          ".hero-form",
          { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
          "-=0.9"
        );
    },
    { scope: containerRef }
  );

  const selectService = (id: string) => {
    setFormData((prev) => ({ ...prev, service: id }));
    setStep(2);
  };

  const selectSize = (id: string) => {
    setFormData((prev) => ({ ...prev, homeSize: id }));
    setStep(3);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      {/* ── Dark background ── */}
      <div className="absolute inset-0 bg-[#0c1923]" />
      {/* Atmospheric gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c1923] via-[#112233] to-[#0a1520]" />
      <div className="pointer-events-none absolute inset-0">
        {/* Soft accent glow — bottom right */}
        <div className="absolute -bottom-32 -right-32 h-[700px] w-[700px] rounded-full bg-accent/[0.07] blur-[140px]" />
        {/* Subtle warm highlight — upper left */}
        <div className="absolute -top-20 -left-20 h-[500px] w-[500px] rounded-full bg-white/[0.015] blur-[120px]" />
        {/* Mid glow for depth */}
        <div className="absolute top-1/2 left-[38%] h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.04] blur-[100px]" />
      </div>


      {/* ── Content ── */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pt-24 pb-12 md:px-10 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 xl:gap-16">

          {/* ── LEFT: Text ── */}
          <div className="max-w-[580px]">
            {/* Badge */}
            <div className="hero-badge mb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.05] px-4 py-1.5 text-[11.5px] font-semibold tracking-widest uppercase text-white/60 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Licensed &amp; Insured — Serving Since 2009
              </span>
            </div>

            {/* Headline */}
            <h1 className="mb-4">
              <span className="line-mask">
                <span className="hero-line block text-[clamp(2.2rem,4.2vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.04em] text-white">
                  We Protect Your
                </span>
              </span>
              <span className="line-mask">
                <span className="hero-line block text-[clamp(2.2rem,4.2vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.04em] text-white">
                  Home From The
                </span>
              </span>
              <span className="line-mask">
                <span className="hero-line block text-[clamp(2.2rem,4.2vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.04em]">
                  <span className="text-accent">Top Down</span>
                  <span className="text-white">.</span>
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle mb-6 max-w-[480px] text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.7] text-white/55">
              Premium gutter installation, cleaning, and repair trusted by
              2,500+ homeowners. Because every detail above your head matters.
            </p>

            {/* CTAs */}
            <div className="hero-actions mb-6 flex flex-wrap items-center gap-3">
              <a
                href="#quote"
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-[14px] text-[15px] font-semibold text-white shadow-lg shadow-accent/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-accent/30"
              >
                Get a Free Estimate
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.14] bg-white/[0.06] px-7 py-[14px] text-[15px] font-semibold text-white/85 backdrop-blur-sm transition-all duration-300 hover:border-white/25 hover:bg-white/[0.1]"
              >
                View Our Services
              </a>
            </div>

            {/* Social proof */}
            <div className="hero-social flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-[14px] font-medium text-white/55">
                  4.9 from{" "}
                  <span className="text-white/85 font-semibold">
                    500+ reviews
                  </span>
                </span>
              </div>
              <a
                href="tel:+15551234567"
                className="group flex w-fit items-center gap-2 text-[14px] font-medium text-white/50 transition-colors duration-200 hover:text-white/85"
              >
                <Phone
                  size={14}
                  className="text-accent transition-transform duration-200 group-hover:scale-110"
                />
                Or call (555) 123-4567
              </a>
            </div>
          </div>

          {/* ── RIGHT: Floating Form Card ── */}
          <div className="hero-form lg:mt-14 lg:pl-4">
            <div className="rounded-2xl border border-white/[0.07] bg-white p-6 shadow-[0_32px_80px_rgba(0,0,0,0.45)] sm:p-8">
              {/* Card header — centered */}
              <div className="mb-6 text-center">
                <h2 className="text-[1.25rem] font-bold text-foreground">
                  Get Your Free Estimate
                </h2>
                <div className="mt-2 flex items-center justify-center gap-5 text-[13px] text-muted">
                  <span className="flex items-center gap-1.5">
                    <Check size={13} className="text-accent" strokeWidth={2.5} />
                    No obligation
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check size={13} className="text-accent" strokeWidth={2.5} />
                    60 seconds
                  </span>
                </div>
              </div>

              {/* Step indicator — full-width centered */}
              <div className="mb-7 flex items-center justify-center">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-semibold transition-all duration-300 ${
                        step >= s
                          ? "bg-accent text-white"
                          : "bg-foreground/[0.05] text-muted"
                      }`}
                    >
                      {step > s ? (
                        <Check size={14} strokeWidth={3} />
                      ) : (
                        s
                      )}
                    </div>
                    {s < 3 && (
                      <div
                        className={`h-[2px] w-14 rounded-full transition-all duration-500 sm:w-20 ${
                          step > s ? "bg-accent" : "bg-foreground/[0.06]"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Form steps */}
              <div className="relative min-h-[260px]">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="flex h-full flex-col items-center justify-center py-8 text-center"
                    >
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                        <Check
                          size={28}
                          className="text-accent"
                          strokeWidth={2.5}
                        />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">
                        We&apos;ll be in touch!
                      </h3>
                      <p className="mt-2 max-w-[280px] text-[15px] leading-relaxed text-muted">
                        Expect a call within a few hours. We look forward to
                        helping you out.
                      </p>
                    </motion.div>
                  ) : step === 1 ? (
                    /* Step 1 — Service type */
                    <motion.div
                      key="step1"
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <h3 className="mb-1 text-center text-[17px] font-bold text-foreground">
                        What do you need?
                      </h3>
                      <p className="mb-5 text-center text-[13.5px] text-muted">
                        Select a service to get started.
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {serviceOptions.map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => selectService(opt.id)}
                            className="group flex flex-col items-center gap-2.5 rounded-xl border border-foreground/[0.06] px-4 py-5 text-center transition-all duration-300 hover:border-accent/40 hover:bg-accent/[0.03] hover:shadow-sm"
                          >
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground/[0.04] transition-colors duration-300 group-hover:bg-accent/10">
                              <opt.icon
                                size={20}
                                className="text-muted transition-colors duration-300 group-hover:text-accent"
                                strokeWidth={1.5}
                              />
                            </div>
                            <span className="text-[13px] font-semibold text-foreground">
                              {opt.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  ) : step === 2 ? (
                    /* Step 2 — Home size */
                    <motion.div
                      key="step2"
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <button
                        onClick={() => setStep(1)}
                        className="mb-4 flex items-center justify-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-foreground w-full"
                      >
                        <ArrowLeft size={14} />
                        Back
                      </button>
                      <h3 className="mb-1 text-center text-[17px] font-bold text-foreground">
                        How big is your home?
                      </h3>
                      <p className="mb-5 text-center text-[13.5px] text-muted">
                        This helps us estimate the job.
                      </p>
                      <div className="grid grid-cols-3 gap-3">
                        {sizeOptions.map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => selectSize(opt.id)}
                            className="group flex flex-col items-center gap-2.5 rounded-xl border border-foreground/[0.06] px-3 py-5 text-center transition-all duration-300 hover:border-accent/40 hover:bg-accent/[0.03] hover:shadow-sm"
                          >
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground/[0.04] transition-colors duration-300 group-hover:bg-accent/10">
                              <opt.icon
                                size={20}
                                className="text-muted transition-colors duration-300 group-hover:text-accent"
                                strokeWidth={1.5}
                              />
                            </div>
                            <span className="text-[13px] font-semibold text-foreground">
                              {opt.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    /* Step 3 — Contact info */
                    <motion.div
                      key="step3"
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <button
                        onClick={() => setStep(2)}
                        className="mb-4 flex w-full items-center justify-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-foreground"
                      >
                        <ArrowLeft size={14} />
                        Back
                      </button>
                      <h3 className="mb-1 text-center text-[17px] font-bold text-foreground">
                        Almost done!
                      </h3>
                      <p className="mb-5 text-center text-[13.5px] text-muted">
                        How should we reach you?
                      </p>
                      <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-3"
                      >
                        <input
                          type="text"
                          required
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          className="rounded-xl border border-foreground/[0.08] bg-background px-4 py-3.5 text-[15px] text-foreground outline-none transition-all duration-200 placeholder:text-muted/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/10"
                        />
                        <input
                          type="tel"
                          required
                          placeholder="Phone number"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }))
                          }
                          className="rounded-xl border border-foreground/[0.08] bg-background px-4 py-3.5 text-[15px] text-foreground outline-none transition-all duration-200 placeholder:text-muted/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/10"
                        />
                        <div className="flex flex-col gap-2">
                          <label className="text-[13px] font-medium text-muted">
                            Best time to call
                          </label>
                          <div className="flex gap-2">
                            {timeOptions.map((time) => (
                              <button
                                type="button"
                                key={time}
                                onClick={() =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    bestTime: time,
                                  }))
                                }
                                className={`flex-1 rounded-lg border px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                                  formData.bestTime === time
                                    ? "border-accent bg-accent/[0.06] text-accent"
                                    : "border-foreground/[0.08] text-muted hover:border-foreground/[0.15] hover:text-foreground"
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                        <button
                          type="submit"
                          className="group mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/20"
                        >
                          Get My Free Estimate
                          <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Micro trust nudge */}
            <p className="mt-3 text-center text-[12px] text-white/35">
              Join 2,500+ homeowners who trust us with their gutters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
