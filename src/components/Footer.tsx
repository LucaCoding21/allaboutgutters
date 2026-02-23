"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Hidden Gutters", href: "/hidden-gutters" },
    { label: "Gutter Cleaning", href: "/cleaning-repair" },
    { label: "Gutter Repair", href: "/cleaning-repair" },
    { label: "New Installation", href: "/services" },
    { label: "All Services", href: "/services" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-foreground">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/">
              <span className="text-[14px] font-bold tracking-[0.12em] uppercase text-white">
                All About Gutters
              </span>
            </Link>
            <p className="mt-4 max-w-[280px] text-sm leading-relaxed text-white/35">
              Premium gutter installation, cleaning, and repair. Protecting
              homes from the top down since 2009.
            </p>

            {/* Contact Info */}
            <div className="mt-6 flex flex-col gap-3">
              <a
                href="tel:+15551234567"
                className="flex items-center gap-3 text-sm text-white/40 transition-colors hover:text-white/70"
              >
                <Phone size={14} />
                (555) 123-4567
              </a>
              <a
                href="mailto:hello@allaboutgutters.com"
                className="flex items-center gap-3 text-sm text-white/40 transition-colors hover:text-white/70"
              >
                <Mail size={14} />
                hello@allaboutgutters.com
              </a>
              <span className="flex items-center gap-3 text-sm text-white/40">
                <MapPin size={14} />
                Serving the Greater Metro Area
              </span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-[12px] font-semibold tracking-[0.15em] uppercase text-white/25">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/40 transition-colors duration-200 hover:text-white/70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-[12px] font-semibold tracking-[0.15em] uppercase text-white/25">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/40 transition-colors duration-200 hover:text-white/70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="mb-4 text-[12px] font-semibold tracking-[0.15em] uppercase text-white/25">
              Business Hours
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-white/40">
              <li className="flex justify-between">
                <span>Monday – Friday</span>
                <span className="text-white/55">7am – 6pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white/55">8am – 4pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white/55">Closed</span>
              </li>
            </ul>

            {/* Emergency */}
            <div className="mt-6 rounded-xl bg-white/[0.04] p-4">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-red">
                Emergency Service
              </p>
              <p className="mt-1 text-sm text-white/40">
                Storm damage? Call us 24/7.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 md:flex-row">
          <p className="text-[12px] text-white/20">
            &copy; {new Date().getFullYear()} All About Gutters. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-[12px] text-white/20">
            <Link
              href="/privacy"
              className="transition-colors hover:text-white/40"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-white/40"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
