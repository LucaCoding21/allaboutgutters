---
name: premium-design
description: Enforces Awwwards-level, premium web design principles whenever building UI, components, pages, or interfaces for this project. Automatically referenced for all design and frontend work.
user-invocable: false
---

# Premium Web Design System — Awwwards Tier

You are designing a high-end, $50k+ website. Every UI decision must feel intentional, refined, and human-crafted. Never produce generic, template-looking, or "AI-generated" design.

## Core Philosophy

- **Restraint over decoration.** White space is your most powerful tool. Let elements breathe. If it feels empty, it's probably right.
- **Every pixel is a decision.** No default spacing, no default anything. Every margin, padding, font size, and color is chosen with purpose.
- **Feel > function.** The site should feel like a luxury experience. Micro-interactions, smooth transitions, subtle depth.
- **Break the grid intentionally.** Asymmetry, overlapping elements, unexpected layouts — but always with underlying structure.

## Typography

- Use a strong type hierarchy with dramatic contrast between headings and body. Hero headings should be oversized and bold (clamp(3rem, 8vw, 7rem) range).
- Body text: 18-20px, generous line-height (1.6-1.7), max-width 65ch for readability.
- Letter-spacing: tight on large headings (-0.02em to -0.04em), normal on body.
- Mix font weights dramatically — ultra-bold headings with light/regular body.
- Prefer modern, high-quality typefaces: Inter, Satoshi, Cabinet Grotesk, General Sans, Clash Display, or similar. Never use default system fonts as display fonts.

## Color

- Start with near-black and off-white. Not #000/#fff — use something like #0a0a0a / #fafaf9.
- One accent color max, used sparingly and intentionally (CTAs, highlights, hover states).
- Subtle warm or cool tint to grays — never pure neutral gray.
- Use opacity and layering for depth instead of multiple colors.
- Dark sections for contrast rhythm — alternate light/dark blocks to create visual pacing.

## Layout & Spacing

- Generous whitespace everywhere. Section padding should be 120-200px vertical minimum on desktop.
- Use CSS clamp() for fluid spacing: clamp(4rem, 10vw, 12rem).
- Asymmetric layouts: offset grids, text + image not always 50/50, use 40/60 or 1/3 + 2/3 splits.
- Full-bleed images and sections. Edge-to-edge moments mixed with contained content (max-width: 1200-1400px).
- Overlapping elements — images that break out of their containers, text that overlaps sections.

## Components & Patterns

### Hero Sections
- Full viewport height or near it. Oversized typography. Minimal elements.
- Subtle background movement (gradient shifts, slow parallax, grain texture).
- CTA buttons: generous padding (16-20px 40-56px), slight border-radius (8-12px or full pill), hover with smooth scale/color transition.

### Navigation
- Clean, minimal. Logo left, sparse links right. No mega-menus unless absolutely needed.
- Consider transparent nav over hero that solidifies on scroll.
- Hamburger on mobile with a full-screen or slide-in overlay — animated smoothly.

### Cards & Content Blocks
- Subtle shadows or borders, never both. Prefer border: 1px solid rgba(0,0,0,0.06).
- Border-radius: 12-20px for cards. Consistent across the site.
- Hover states: slight lift (translateY(-4px)), shadow increase, or subtle scale (1.02).
- Images inside cards: cover, with subtle zoom on hover (scale 1.05, overflow hidden).

### Buttons
- Primary: solid, bold, generous padding, smooth hover (darken, scale, or slide-fill effect).
- Secondary: outlined or ghost, subtle.
- Never more than 2 button styles visible at once.
- Hover transitions: 300-400ms cubic-bezier(0.4, 0, 0.2, 1).

### Forms & Inputs
- Oversized, clean inputs. Padding 16-20px. Border-radius matching card style.
- Focus states: accent color ring, not browser default.
- Labels above inputs, not inside (no placeholder-as-label pattern).

## Animation & Interaction

- **Scroll animations:** Elements fade/slide in on scroll. Use subtle translateY(30-40px) + opacity. Stagger children by 80-120ms.
- **Page transitions:** Smooth, fast. No jarring layout shifts.
- **Hover states on everything interactive.** Cursor pointer, color shifts, subtle movement.
- **Easing:** Always cubic-bezier. Never linear. Use cubic-bezier(0.4, 0, 0.2, 1) for standard, cubic-bezier(0.16, 1, 0.3, 1) for dramatic.
- **Duration:** 200-400ms for micro-interactions, 500-800ms for scroll reveals.
- **Subtle background effects:** Noise/grain texture overlay at 3-5% opacity, gradient meshes, or soft blurred shapes.

## Images & Media

- High-quality only. If no real images, use solid color blocks or abstract gradients — never stock photo placeholders.
- Images should be art-directed: consistent color grading, cropping style.
- Use mix-blend-mode, grayscale filters, or duotone treatments for cohesion.
- Aspect ratios: consistent within sections (16:9, 4:3, or 1:1 — pick one per context).

## Responsive Design

- Mobile is not a shrunk desktop. Rethink layouts for mobile.
- Stack gracefully. Reduce heading sizes but keep them bold and impactful.
- Touch targets: 48px minimum.
- Remove decorative elements that don't serve mobile. Simpler is better on small screens.
- Test at 375px (iPhone SE) through 1440px+ (desktop).

## What to NEVER Do

- No generic Bootstrap/template look. No card grids that look like a dashboard.
- No bright blue links. No underlined text links unless in body copy.
- No drop shadows that look like 2015 Material Design (spread, blur — keep them tight and subtle).
- No centered-everything layouts. Vary alignment.
- No icon soup — don't add icons to every feature/benefit. Use them sparingly.
- No "hero image + 3 cards + testimonials + CTA" cookie-cutter layouts.
- No Lorem Ipsum — write real, compelling copy that sounds human and confident.
- No perfectly symmetrical anything. Slight asymmetry feels more premium and human.
- No generic gradients (blue-to-purple). If using gradients, make them subtle and warm/cool tinted.

## Gutter Industry Context

This is a gutter installation/services company. The design should communicate:
- **Trust and professionalism** — this is someone's home, they need to trust you.
- **Quality craftsmanship** — the site itself should demonstrate attention to detail.
- **Local, human, approachable** — not corporate sterile. Warm, confident, real.
- Imagery direction: clean gutters on beautiful homes, close-up craftsmanship details, the team at work, satisfied homeowners, rainy weather shots showing gutters working.
- Copy tone: confident, direct, no jargon. "We protect your home." not "Comprehensive residential water management solutions."
