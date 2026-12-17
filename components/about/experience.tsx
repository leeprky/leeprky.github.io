"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

type Entry = {
  company: string;
  role: string;
  period: string;
  brandClass: string;
};

const ENTRIES: Entry[] = [
  {
    company: "The Velvet Coaster (J.D Wetherspoon)",
    role: "Bar Team Leader · Blackpool",
    period: "02/2026 – Current",
    brandClass: "bg-[#141414]",
  },
  {
    company: "Car Cosmetics",
    role: "Apprentice Technician · Diagnostics & Repair",
    period: "05/2025 – 11/2025",
    brandClass: "bg-[#267dff]",
  },
  {
    company: "The Velvet Coaster (J.D Wetherspoon)",
    role: "Bar Associate · High-Volume Service",
    period: "03/2025 – 02/2026",
    brandClass: "bg-[#2b2b2b]",
  },
  {
    company: "313 Logistics, Amazon UK",
    role: "Multi Drop Delivery Driver · Preston",
    period: "11/2024 – 04/2025",
    brandClass: "bg-[#1f2937]",
  },
  {
    company: "Blackpool Pleasure Beach",
    role: "Ride Operator · Safety & Diagnostics",
    period: "03/2023 – 11/2024",
    brandClass: "bg-[#111827]",
  },
  {
    company: "McDonald's",
    role: "Crew Member · Blackpool",
    period: "03/2022 – 02/2023",
    brandClass: "bg-[#27272a]",
  },
];

const COLLAPSED_COUNT = 2.5;
const ROW_HEIGHT = 64;
const ROW_GAP = 8;

export function Experience(): ReactNode {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const collapsedHeight =
    Math.floor(COLLAPSED_COUNT) * ROW_HEIGHT +
    Math.floor(COLLAPSED_COUNT) * ROW_GAP +
    (COLLAPSED_COUNT % 1) * ROW_HEIGHT;
  const hiddenCount = ENTRIES.length - Math.floor(COLLAPSED_COUNT);

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Experience
      </h3>
      <div
        className={`border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border px-2 pt-2 sm:px-4 sm:pt-4 ${
          open ? "pb-2 sm:pb-4" : "pb-0"
        }`}
      >
        <motion.div
          className="relative overflow-hidden"
          initial={false}
          animate={{
            height: open ? "auto" : collapsedHeight,
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <ul className="flex flex-col gap-2">
            {ENTRIES.map((entry) => (
              <li
                key={`${entry.company}-${entry.role}-${entry.period}`}
                className="bg-background border-foreground/5 flex min-h-[64px] items-center gap-4 rounded-3xl border p-2"
              >
                <CompanyLogo entry={entry} />
                <div className="flex min-w-0 flex-col">
                  <span className="text-foreground truncate text-[16px] font-semibold tracking-tight sm:text-[17px]">
                    {entry.company}
                  </span>
                  <span className="text-foreground/65 mt-0.5 text-[13px] tracking-tight sm:text-[14px]">
                    {entry.role}
                    <span className="text-foreground/30 mx-2">•</span>
                    <span className="text-foreground/55">{entry.period}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <AnimatePresence>
          {!open && (
            <motion.div
              key="fade"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[64px] [mask-image:linear-gradient(to_bottom,_transparent_0%,_black_80%)] backdrop-blur-[10px]"
            />
          )}
        </AnimatePresence>

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={`focus-visible:outline-ring text-foreground flex w-full cursor-pointer items-center justify-center gap-1.5 bg-transparent text-[15px] font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid ${
              open
                ? "relative mt-4"
                : "absolute inset-x-0 bottom-0 z-10 py-3 sm:py-4"
            }`}
          >
            {open ? "Show less" : `Show ${hiddenCount} more`}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              className="inline-flex"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        )}
      </div>
    </div>
  );
}

function CompanyLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.company.charAt(0);
  return (
    <span
      className={`ring-foreground/8 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] ring-1 dark:ring-white/10 ${entry.brandClass}`}
      aria-hidden="true"
    >
      <span className="text-[18px] font-semibold tracking-tight text-white">
        {initials}
      </span>
    </span>
  );
}
