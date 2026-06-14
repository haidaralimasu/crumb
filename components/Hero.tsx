"use client";

import { motion } from "motion/react";
import { EmailForm } from "./EmailForm";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export function Hero() {
  return (
    <section className="flex-1 flex flex-col items-center justify-center px-6 pb-16 pt-20 text-center">
      <motion.div
        className="flex flex-col items-center gap-6 max-w-3xl w-full"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Eyebrow */}
        <motion.div variants={item}>
          <span
            className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase px-3 py-1.5 rounded-full border select-none"
            style={{
              borderColor: "var(--border)",
              color: "var(--fg-muted)",
              backgroundColor: "var(--bg-secondary)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: "var(--orange)" }}
            />
            Early Access
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="text-[clamp(2.8rem,8vw,5.5rem)] font-extrabold leading-[1.04] tracking-tight"
          style={{
            fontFamily: "var(--font-outfit), Outfit, sans-serif",
            letterSpacing: "-0.03em",
            color: "var(--fg)",
          }}
        >
          <span style={{ color: "var(--orange)" }}>AI</span> that executes
          <br />
          your processes.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={item}
          className="text-base md:text-lg leading-relaxed max-w-md font-light"
          style={{
            color: "var(--fg-muted)",
            fontFamily: "var(--font-outfit), Outfit, sans-serif",
            fontWeight: 300,
          }}
        >
          Your team&apos;s knowledge lives in Slack threads, PR comments, and
          someone&apos;s head. Crumb turns it into executable skills your
          AI agents can act on — instantly.
        </motion.p>

        {/* Email form */}
        <motion.div variants={item} className="w-full flex justify-center">
          <EmailForm />
        </motion.div>

        {/* Trust line */}
        <motion.p
          variants={item}
          className="text-xs"
          style={{ color: "var(--fg-subtle)" }}
        >
          No spam. First 50 teams get white-glove onboarding.
        </motion.p>
      </motion.div>
    </section>
  );
}
