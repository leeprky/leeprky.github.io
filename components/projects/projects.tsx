import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Cog,
  Cpu,
  Dices,
  Layers,
  Terminal,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  href: string;
  ctaLabel: string;
  imageClass: string;
  image: string;
  imageAlt: string;
};

const PROJECTS: Project[] = [
  {
    id: "microfit",
    icon: Activity,
    iconLabel: "MicroFit",
    title:
      "Material 3 Expressive strength, adaptive macro & nutrition tracker for Android + Wear OS.",
    description:
      "Built natively in Kotlin with companion Wear OS rest timers, adaptive macro tracking, and clean workout logging.",
    meta: "Kotlin · Android · Wear OS",
    href: "https://leeprky.github.io/MicroFit/",
    ctaLabel: "Open MicroFit",
    imageClass: "aspect-4/3",
    image: "/projects/microfit.svg",
    imageAlt: "MicroFit Android and Wear OS interface preview",
  },
  {
    id: "drunk-uno",
    icon: Dices,
    iconLabel: "Drunk Uno",
    title:
      "The Ultimate Uno Drinking Game & Live Party Scoreboard Web App built for fast tabletop play.",
    description:
      "Zero-install browser app engineered for chaotic nights with mates — responsive card prompts, custom rules, and live turn tracking.",
    meta: "Web App · HTML · JavaScript",
    href: "https://leeprky.github.io/drunk-uno/",
    ctaLabel: "Launch Drunk Uno",
    imageClass: "aspect-4/3",
    image: "/projects/drunk-uno.svg",
    imageAlt: "Drunk Uno live party scoreboard interface preview",
  },
  {
    id: "tricycle",
    icon: Cog,
    iconLabel: "Engineering Prototype",
    title:
      "Motorised incline-climbing tricycle engineered around a 256:1 compound gear reduction train.",
    description:
      "Designed, wired, and physically prototyped to climb steep wooden inclines — iterating on torque delivery, layout, and traction.",
    meta: "SolidWorks CAD · 256:1 Gear Train · Prototyping",
    href: "/about/",
    ctaLabel: "Read Engineering CV",
    imageClass: "aspect-4/3",
    image: "/projects/tricycle.svg",
    imageAlt: "256:1 compound gear reduction train technical diagram",
  },
  {
    id: "discord-themes",
    icon: Layers,
    iconLabel: "UI & SCSS Themes",
    title:
      "Modular CSS/SCSS themes for desktop clients: MaterialYouTheme, WindowsXI, Vintage, and Lode.",
    description:
      "Overhauled component layouts, light/dark palettes, and CSS specificity handling across Powercord and desktop client updates.",
    meta: "SCSS · HTML · UI Systems",
    href: "https://github.com/leeprky/MaterialYouTheme",
    ctaLabel: "Inspect MaterialYouTheme",
    imageClass: "aspect-4/3",
    image: "/projects/themes.svg",
    imageAlt: "Modular SCSS theme suite preview",
  },
  {
    id: "darkshadow",
    icon: Terminal,
    iconLabel: "DarkShadowShell-ARM64",
    title:
      "Desktop shell environment and Wayland dotfiles tuned for Arch/NixOS on ARM64 hardware.",
    description:
      "Custom QML panels and shell automation crafted for fast keyboard-first Linux workflows.",
    meta: "QML · Shell · Arch / NixOS Wayland",
    href: "https://github.com/leeprky/DarkShadowShell-ARM64",
    ctaLabel: "View Dotfiles",
    imageClass: "aspect-4/3",
    image: "/projects/darkshadow.svg",
    imageAlt: "DarkShadowShell ARM64 Wayland shell configuration preview",
  },
  {
    id: "hide-oem",
    icon: Cpu,
    iconLabel: "HideOemUnlock",
    title:
      "Lightweight Android shell utility script for inspecting and managing device system state.",
    description:
      "Focused shell tooling built from hands-on Android administration and diagnostics.",
    meta: "Shell · Android Tooling",
    href: "https://github.com/leeprky/HideOemUnlock",
    ctaLabel: "View Repository",
    imageClass: "aspect-4/3",
    image: "/projects/hide-oem.svg",
    imageAlt: "HideOemUnlock Android shell utility preview",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              Selected builds
            </h2>
            <p className="text-foreground/65 max-w-[36ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
              Hardware prototypes, Android &amp; Wear OS apps, live web tools,
              and Linux/SCSS systems.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border-foreground/8 focus-visible:outline-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  const isExternal = project.href.startsWith("http");

  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article className="group/project border-foreground/8 bg-background flex translate-y-0 flex-col gap-4 rounded-3xl border p-3 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[translate,box-shadow,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--foreground)_14%,transparent)] hover:shadow-[0_10px_20px_-8px_rgb(0_0_0/0.12),0_4px_8px_-4px_rgb(0_0_0/0.08)] sm:p-3.5 dark:shadow-[0_1px_2px_rgb(0_0_0/0.4)] dark:hover:shadow-[0_10px_24px_-8px_rgb(0_0_0/0.6),0_4px_8px_-4px_rgb(0_0_0/0.4)]">
        <header className="flex items-center justify-between gap-2.5 px-1 pt-2">
          <div className="flex items-center gap-2.5">
            <span className="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
              <Icon className="text-foreground h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-foreground text-sm font-medium tracking-tight">
              {project.iconLabel}
            </span>
          </div>
          <Link
            href={project.href}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="text-foreground/65 hover:text-foreground focus-visible:outline-ring inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
          >
            <span>{project.ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </header>

        <div
          className={`ring-foreground/5 bg-foreground/5 relative w-full overflow-hidden rounded-2xl ring-1 ${project.imageClass}`}
        >
          <div className="absolute inset-0 scale-100 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/project:scale-[1.06]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
              priority={index < 2}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
            {project.title}
          </h3>
          <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <p className="text-foreground/50 px-1 pb-2 text-[12px] tracking-tight">
          {project.meta}
        </p>
      </article>
    </FadeIn>
  );
}
