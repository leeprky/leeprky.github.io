import type { ReactNode } from "react";

const SKILLS = [
  "SolidWorks & CAD",
  "OBD-II & FORScan",
  "Circuit Prototyping",
  "256:1 Gear Trains",
  "Kotlin & Wear OS",
  "Python & MATLAB",
  "HTML & CSS / SCSS",
  "Arch / NixOS / Wayland",
  "Team Leadership",
  "Safety & CQSMA",
];

const AWARDS_AND_CERTS = [
  { label: "DofE — Bronze", detail: "Duke of Edinburgh" },
  { label: "Career Ready", detail: "Career Ready UK" },
  { label: "Heroes Award", detail: "Humanutopia" },
  { label: "Full UK Driving Licence", detail: "Categories AM, B, BE" },
  { label: "ACT Awareness", detail: "Blackpool Pleasure Beach" },
];

export function Skills(): ReactNode {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
          Skills &amp; capabilities
        </h3>
        <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 rounded-4xl border p-2 sm:p-4">
          <div className="flex flex-wrap gap-3">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="border-foreground/8 bg-background text-foreground/85 rounded-full border px-4 py-2 text-[14px] tracking-tight sm:text-[15px]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
          Awards &amp; certificates
        </h3>
        <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 rounded-4xl border p-2 sm:p-4">
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {AWARDS_AND_CERTS.map((item) => (
              <li
                key={item.label}
                className="bg-background border-foreground/5 flex flex-col justify-center rounded-2xl border px-4 py-3"
              >
                <span className="text-foreground text-[15px] font-semibold tracking-tight">
                  {item.label}
                </span>
                <span className="text-foreground/60 text-[13px] tracking-tight">
                  {item.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
