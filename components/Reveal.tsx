"use client";

import { m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hero?: boolean;
}

type RevealCallback = (entry: IntersectionObserverEntry) => void;

const callbacks = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          callbacks.get(entry.target)?.(entry);
        }
      },
      { threshold: 0.01 }
    );
  }
  return sharedObserver;
}

export function Reveal({
  children,
  className,
  delay = 0,
  hero = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState<"idle" | "hidden" | "shown">("idle");

  // Hero elements animate once on client mount after hydration so static HTML stays opacity: 1.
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

  // Below-the-fold reveals share a single IntersectionObserver (no forced layout reads).
  useEffect(() => {
    if (hero || reduced) return;
    const el = ref.current;
    const observer = getSharedObserver();
    if (!el || !observer) return;

    let armed = false;
    const onIntersect: RevealCallback = (entry) => {
      if (entry.isIntersecting || entry.boundingClientRect.top <= 0) {
        if (armed) {
          setStage("shown");
        }
        callbacks.delete(el);
        observer.unobserve(el);
      } else if (!armed) {
        armed = true;
        setStage("hidden");
      }
    };

    callbacks.set(el, onIntersect);
    observer.observe(el);
    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, [hero, reduced]);

  const target =
    stage === "hidden" && !reduced
      ? { opacity: 0, y: 24 }
      : { opacity: 1, y: 0 };

  const transition =
    stage === "shown" && !reduced
      ? { duration: hero ? 0.45 : 0.5, delay, ease: "easeOut" as const }
      : { duration: 0 };

  return (
    <m.div
      ref={ref}
      className={className}
      initial={false}
      animate={target}
      transition={transition}
    >
      {children}
    </m.div>
  );
}
