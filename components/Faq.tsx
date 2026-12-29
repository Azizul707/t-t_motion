"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqProps {
  items: readonly FaqItem[];
}

function FaqRow({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);
  const [exiting, setExiting] = useState(false);
  const reduced = useReducedMotion();

  const toggle = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    if (open) {
      if (reduced) {
        setOpen(false);
        setExiting(false);
      } else {
        setExiting(true);
        setOpen(false);
      }
    } else {
      setExiting(false);
      setOpen(true);
    }
  };

  const isDetailsOpen = open || exiting;

  return (
    <details
      open={isDetailsOpen}
      className="card-hover rounded-2xl border border-border bg-surface"
    >
      <summary
        onClick={toggle}
        aria-expanded={open}
        className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-text md:px-6 [&::-webkit-details-marker]:hidden"
      >
        <span>{item.question}</span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-gold"
        >
          {open ? (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M5 12h14" />
            </svg>
          ) : (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          )}
        </span>
      </summary>

      {/* Native <details> keeps answer readable if JS fails; motion animates height/opacity when JS runs */}
      {isDetailsOpen ? (
        <motion.div
          initial={reduced ? false : { height: 0, opacity: 0 }}
          animate={
            open
              ? { height: "auto", opacity: 1 }
              : { height: 0, opacity: 0 }
          }
          transition={{ duration: reduced ? 0 : 0.24, ease: "easeOut" }}
          onAnimationComplete={() => {
            if (!open && exiting) {
              setExiting(false);
            }
          }}
          className="overflow-hidden"
        >
          <div className="border-t border-border/60 px-5 py-4 text-base text-muted md:px-6">
            {item.answer}
          </div>
        </motion.div>
      ) : (
        <div className="border-t border-border/60 px-5 py-4 text-base text-muted md:px-6">
          {item.answer}
        </div>
      )}
    </details>
  );
}

export function Faq({ items }: FaqProps) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <FaqRow key={item.question} item={item} />
      ))}
    </div>
  );
}
