"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hero?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  hero = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [stage, setStage] = useState<"idle" | "hidden" | "shown">("idle");

  // Hero elements animate on client mount after hydration so static HTML stays opacity: 1.
  useEffect(() => {
    if (!hero || reduced) return;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      setStage("hidden");
      raf2 = window.requestAnimationFrame(() => {
        setStage("shown");
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [hero, reduced]);

  // Below-the-fold elements hide only on the client when below the initial viewport,
  // ensuring exported static HTML never contains opacity: 0.
  useEffect(() => {
    if (hero || reduced || stage !== "idle") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.95) {
      setStage("hidden");
    }
  }, [hero, reduced, stage]);

  // Reveal once scrolled into view (or immediately if user enabled reduced motion).
  useEffect(() => {
    if (hero || stage !== "hidden") return;
    if (reduced || inView) {
      setStage("shown");
    }
  }, [hero, reduced, inView, stage]);

  const target =
    stage === "hidden" && !reduced
      ? { opacity: 0, y: 24 }
      : { opacity: 1, y: 0 };

  const transition =
    stage === "shown" && !reduced
      ? { duration: hero ? 0.45 : 0.5, delay, ease: "easeOut" as const }
      : { duration: 0 };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={target}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
