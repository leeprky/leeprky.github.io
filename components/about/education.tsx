import type { ReactNode } from "react";

type Entry = {
  school: string;
  degree: string;
  period: string;
};

const ENTRIES: Entry[] = [
  {
    school: "University of Lancashire",
    degree: "BEng (Hons) Electrical & Electronic Engineering (Foundation Year)",
    period: "09/2026 – Current",
  },
  {
    school: "Blackpool Sixth Form College",
    degree: "BTEC Level 3 National Diploma in IT (D*D*) & A-Level CS (E)",
    period: "09/2021 – 08/2023",
  },
  {
    school: "St Mary's Catholic Academy",
    degree: "GCSEs (Photography 9, BTEC IT Distinction*, Sciences & Maths)",
    period: "09/2016 – 06/2021",
  },
  {
    school: "Dassault Systèmes — CSWA",
    degree: "Certified SOLIDWORKS Associate (3D CAD & Assemblies)",
    period: "In Progress",
  },
  {
    school: "MathWorks — MATLAB Onramp",
    degree: "Vectors, matrices, plotting & engineering scripting",
    period: "12/2026",
  },
  {
    school: "Cisco Networking Academy",
    degree: "Cisco Python Essentials (Core Python & Data Structures)",
    period: "In Progress",
  },
];

export function Education(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Education &amp; Courses
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.school}-${entry.period}`}
              className="bg-background border-foreground/5 flex min-h-[64px] items-center gap-4 rounded-3xl border p-2"
            >
              <SchoolLogo entry={entry} />
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground text-[16px] font-semibold tracking-tight sm:text-[17px]">
                  {entry.school}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[13px] tracking-tight sm:text-[14px]">
                  {entry.degree}
                  <span className="text-foreground/30 mx-2">•</span>
                  <span className="text-foreground/55">{entry.period}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SchoolLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.school.charAt(0);
  return (
    <span
      className="border-foreground/15 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border"
      aria-hidden="true"
    >
      <span className="text-foreground/60 text-[18px] font-semibold tracking-tight">
        {initials}
      </span>
    </span>
  );
}
