import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Background, BEng Electrical & Electronic Engineering studies, mechanical diagnostics apprenticeship, leadership, and technical stack.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="border-foreground/5 bg-foreground/1.5 dark:bg-foreground/3 rounded-4xl border p-8 sm:p-12">
            <h1 className="text-foreground font-serif text-[1.75rem] font-medium tracking-tight sm:text-[2rem]">
              Hello, I&rsquo;m{" "}
              <span className="border-foreground/30 border-b pb-0.5">
                Lee S. Parkinson
              </span>
              .
            </h1>
            <div className="text-foreground/75 mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight sm:text-[18px]">
              <p>
                I&rsquo;m an{" "}
                <strong className="text-foreground font-semibold">
                  Electrical &amp; Electronic Engineering undergraduate
                </strong>{" "}
                at the University of Lancashire (Preston, Lancashire), combining{" "}
                <strong className="text-foreground font-semibold">
                  mechanical diagnostics, service, and repair skills
                </strong>{" "}
                from a completed apprenticeship at Car Cosmetics with hands-on
                CAD and circuit prototyping.
              </p>
              <p>
                Alongside engineering, I build native{" "}
                <strong className="text-foreground font-semibold">
                  Android &amp; Wear OS apps
                </strong>{" "}
                (MicroFit), interactive web apps (Drunk Uno), and custom Linux
                Wayland &amp; Discord UI tooling under{" "}
                <strong className="text-foreground font-semibold">
                  @leeprky
                </strong>
                .
              </p>
              <p>
                Outside the workshop and terminal, I bring proven{" "}
                <strong className="text-foreground font-semibold">
                  team leadership and health-and-safety discipline
                </strong>{" "}
                from leading peak shifts at J.D. Wetherspoon and operating
                flagship rides at Blackpool Pleasure Beach — and I&rsquo;m open
                to{" "}
                <strong className="text-foreground font-semibold">
                  technical or junior engineering roles
                </strong>
                .
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Experience />
            <Education />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
