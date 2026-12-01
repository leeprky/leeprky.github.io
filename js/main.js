/* ==========================================================================
   LEE S. PARKINSON — INTERACTIVE BLUEPRINT & GSAP ANIMATION ENGINE
   Stack: GSAP 3.13 + ScrollTrigger + ScrollToPlugin + Lenis Smooth Scroll
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Render crisp Lucide vector icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Theme Toggle (Dark Blueprint <-> Light Architectural Vellum)
  const rootEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("lsp-theme");
  if (savedTheme === "blueprint-light" || savedTheme === "blueprint-dark") {
    rootEl.setAttribute("data-theme", savedTheme);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = rootEl.getAttribute("data-theme") || "blueprint-dark";
      const next = current === "blueprint-dark" ? "blueprint-light" : "blueprint-dark";
      rootEl.setAttribute("data-theme", next);
      localStorage.setItem("lsp-theme", next);
    });
  }

  // 3. Live CAD Cursor Coordinates + Frosted Card Specular Spotlight
  const coordsEl = document.getElementById("cad-coords");
  const spotlightCards = document.querySelectorAll(".spotlight-card");

  window.addEventListener(
    "pointermove",
    (e) => {
      if (coordsEl) {
        const x = String(Math.round(e.clientX)).padStart(4, "0");
        const y = String(Math.round(e.clientY + window.scrollY)).padStart(4, "0");
        coordsEl.textContent = `X: ${x}  Y: ${y}`;
      }

      spotlightCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (
          e.clientY >= rect.top - 120 &&
          e.clientY <= rect.bottom + 120 &&
          e.clientX >= rect.left - 120 &&
          e.clientX <= rect.right + 120
        ) {
          card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        }
      });
    },
    { passive: true }
  );

  // 4. Copy Email Interaction
  const copyBtn = document.getElementById("copy-email-btn");
  const copyText = document.getElementById("copy-email-text");
  if (copyBtn && copyText) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "leeparkinson@protonmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyText.textContent = "Copied: leeparkinson@protonmail.com";
        setTimeout(() => {
          copyText.textContent = "Copy Email Address";
        }, 2600);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 5. Initialize Lenis Smooth Scroll & Sync with GSAP Ticker
  let lenis = null;
  const hasGSAP = typeof window.gsap !== "undefined";

  if (hasGSAP && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.ScrollToPlugin) {
      gsap.registerPlugin(ScrollToPlugin);
    }
  }

  if (!prefersReducedMotion && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    if (hasGSAP && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  // Smooth Anchor Navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -76, duration: 1.2 });
      } else if (hasGSAP && window.ScrollToPlugin) {
        gsap.to(window, { duration: 0.9, scrollTo: { y: targetEl, offsetY: 76 }, ease: "power3.out" });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 6. GSAP Animations & Blueprint Orchestration
  if (hasGSAP && !prefersReducedMotion) {
    // 6a. Prepare SVG stroke-dashoffset for CAD line drawing
    const drawPaths = document.querySelectorAll("#hero-blueprint-svg .draw-path");
    drawPaths.forEach((path) => {
      if (typeof path.getTotalLength === "function") {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      }
    });

    // 6b. Hero Boot Sequence Timeline
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    heroTl
      .from(".glass-nav", {
        y: -28,
        opacity: 0,
        duration: 0.85,
      })
      .from(
        ".hero-reveal",
        {
          y: 26,
          opacity: 0,
          filter: "blur(8px)",
          duration: 0.85,
          stagger: 0.1,
          clearProps: "filter",
        },
        "-=0.45"
      )
      .to(
        drawPaths,
        {
          strokeDashoffset: 0,
          duration: 1.45,
          stagger: 0.08,
          ease: "power2.inOut",
        },
        "-=0.9"
      )
      .from(
        ".metric-tile",
        {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
        },
        "-=0.75"
      );

    // 6c. Continuous Orthographic Schematic Rotor Motion
    gsap.to("#hero-rotor-outer", {
      rotation: 360,
      svgOrigin: "230 170",
      duration: 38,
      repeat: -1,
      ease: "none",
    });

    gsap.to("#hero-rotor-inner", {
      rotation: -360,
      svgOrigin: "230 170",
      duration: 24,
      repeat: -1,
      ease: "none",
    });

    gsap.to("#hero-pinion-left", {
      rotation: -360,
      svgOrigin: "116 170",
      duration: 12,
      repeat: -1,
      ease: "none",
    });

    gsap.to("#hero-pinion-right", {
      rotation: 360,
      svgOrigin: "344 170",
      duration: 12,
      repeat: -1,
      ease: "none",
    });

    // 6d. Metric Number Count-Up
    document.querySelectorAll(".counter").forEach((counterEl) => {
      const targetVal = parseInt(counterEl.getAttribute("data-target") || "0", 10);
      const state = { val: 0 };
      gsap.to(state, {
        val: targetVal,
        duration: 1.6,
        delay: 0.35,
        ease: "power2.out",
        onUpdate: () => {
          counterEl.textContent = String(Math.round(state.val));
        },
      });
    });

    // 6e. Scroll-Triggered Reveals (Blur-to-Crisp Apple/Google Transition)
    gsap.utils.toArray(".reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 34,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.85,
        ease: "power3.out",
        clearProps: "filter",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    });

    // 6f. Bento Skill Proficiency Bars
    gsap.utils.toArray(".meter-fill").forEach((bar) => {
      const targetWidth = bar.getAttribute("data-width") || "75%";
      gsap.to(bar, {
        width: targetWidth,
        duration: 1.25,
        ease: "expo.out",
        scrollTrigger: {
          trigger: bar,
          start: "top 90%",
        },
      });
    });

    // 6g. Experience Timeline Rail Progress Illumination
    const timelineProgress = document.getElementById("timeline-progress");
    const timelineWrapper = document.querySelector(".timeline-wrapper");
    if (timelineProgress && timelineWrapper) {
      gsap.to(timelineProgress, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: timelineWrapper,
          start: "top 70%",
          end: "bottom 65%",
          scrub: 0.35,
        },
      });
    }

    // 6h. Ambient Blur Orbs Subtle Scroll Parallax
    gsap.to(".orb-primary", {
      yPercent: 22,
      xPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
      },
    });

    gsap.to(".orb-secondary", {
      yPercent: -24,
      xPercent: -10,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
      },
    });

    // 6i. Active Navigation Pill Sync on Scroll
    const navPills = document.querySelectorAll(".nav-pill");
    const sections = document.querySelectorAll("main section[id]");
    sections.forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (self.isActive) {
            const id = sec.getAttribute("id");
            const hasMatchingPill = Array.from(navPills).some(
              (pill) => pill.getAttribute("data-section") === id
            );
            if (hasMatchingPill) {
              navPills.forEach((pill) => {
                pill.classList.toggle("active", pill.getAttribute("data-section") === id);
              });
            }
          }
        },
      });
    });

    // 6j. Tactile Magnetic Buttons
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        xTo(relX * 0.18);
        yTo(relY * 0.22);
      });

      btn.addEventListener("pointerleave", () => {
        xTo(0);
        yTo(0);
      });
    });
  } else {
    // Reduced-motion fallback for skill meters
    document.querySelectorAll(".meter-fill").forEach((bar) => {
      bar.style.width = bar.getAttribute("data-width") || "75%";
    });
  }

  // 7. Interactive 256:1 Compound Gear Reduction Simulator
  const rpmSlider = document.getElementById("rpm-slider");
  const inclineSlider = document.getElementById("incline-slider");
  const rpmDisplay = document.getElementById("rpm-display");
  const inclineDisplay = document.getElementById("incline-display");
  const axleRpmOutput = document.getElementById("axle-rpm-output");
  const torqueOutput = document.getElementById("torque-output");
  const climbStatus = document.getElementById("climb-status");

  const gear1 = document.getElementById("sim-gear-1");
  const gear2 = document.getElementById("sim-gear-2");
  const gear3 = document.getElementById("sim-gear-3");
  const gear4 = document.getElementById("sim-gear-4");

  const gearState = {
    motorRpm: 6400,
    inclineDeg: 32,
    angle1: 0,
    angle2: 0,
    angle3: 0,
    angle4: 0,
  };

  function updateGearTelemetry() {
    if (!rpmSlider || !inclineSlider) return;

    gearState.motorRpm = Number(rpmSlider.value);
    gearState.inclineDeg = Number(inclineSlider.value);

    const axleRpm = gearState.motorRpm / 256;
    // 4-stage spur gear train (~96% efficiency per mesh => 0.96^4 ≈ 0.849)
    const effectiveTorqueMult = (256 * Math.pow(0.96, 4)).toFixed(1);

    if (rpmDisplay) {
      rpmDisplay.textContent = `${gearState.motorRpm.toLocaleString("en-GB")} RPM`;
    }
    if (inclineDisplay) {
      const label =
        gearState.inclineDeg >= 35
          ? "Extreme"
          : gearState.inclineDeg >= 25
          ? "Steep"
          : "Moderate";
      inclineDisplay.textContent = `${gearState.inclineDeg}° ${label}`;
    }
    if (axleRpmOutput) {
      axleRpmOutput.textContent = `${axleRpm.toFixed(1)} RPM`;
    }
    if (torqueOutput) {
      torqueOutput.textContent = `${effectiveTorqueMult}× Eff.`;
    }
    if (climbStatus) {
      if (gearState.inclineDeg >= 38 && gearState.motorRpm < 3600) {
        climbStatus.textContent = "HIGH LOAD · BOOST RPM";
      } else if (gearState.inclineDeg >= 34) {
        climbStatus.textContent = "PEAK TORQUE CLIMB";
      } else {
        climbStatus.textContent = "TRACTION LOCKED";
      }
    }
  }

  if (rpmSlider && inclineSlider) {
    rpmSlider.addEventListener("input", updateGearTelemetry);
    inclineSlider.addEventListener("input", updateGearTelemetry);
    updateGearTelemetry();
  }

  // Animate compound gear rotation continuously based on live motor RPM
  if (!prefersReducedMotion && gear1 && gear2 && gear3 && gear4) {
    let lastTime = performance.now();
    const tickGears = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Visual angular speed scaled from motor RPM so each reduction stage is clearly observable
      const baseDegPerSec = (gearState.motorRpm / 6400) * 260;
      gearState.angle1 = (gearState.angle1 + baseDegPerSec * dt) % 360;
      gearState.angle2 = (gearState.angle2 - (baseDegPerSec / 4) * dt) % 360;
      gearState.angle3 = (gearState.angle3 + (baseDegPerSec / 16) * dt) % 360;
      // Final 256:1 output stage (exaggerated slightly by 4x visually so slow high-torque crawl is perceptible)
      gearState.angle4 = (gearState.angle4 - (baseDegPerSec / 64) * dt) % 360;

      gear1.setAttribute("transform", `translate(68, 105) rotate(${gearState.angle1.toFixed(2)})`);
      gear2.setAttribute("transform", `translate(148, 105) rotate(${gearState.angle2.toFixed(2)})`);
      gear3.setAttribute("transform", `translate(240, 105) rotate(${gearState.angle3.toFixed(2)})`);
      gear4.setAttribute("transform", `translate(344, 105) rotate(${gearState.angle4.toFixed(2)})`);

      requestAnimationFrame(tickGears);
    };
    requestAnimationFrame(tickGears);
  }

  // 8. Work Experience Category Filter Chips
  const filterChips = document.querySelectorAll(".filter-chip");
  const timelineItems = document.querySelectorAll(".timeline-item");

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const selected = chip.getAttribute("data-filter") || "all";

      filterChips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("active", active);
        c.setAttribute("aria-selected", active ? "true" : "false");
      });

      timelineItems.forEach((item) => {
        const cats = (item.getAttribute("data-category") || "").split(/\s+/);
        const show = selected === "all" || cats.includes(selected);
        item.classList.toggle("is-hidden", !show);

        if (show && hasGSAP && !prefersReducedMotion) {
          gsap.fromTo(
            item,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
          );
        }
      });

      if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
      }
    });
  });

  // Ensure ScrollTrigger recalculates exact positions once web fonts & icons settle
  window.addEventListener("load", () => {
    if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
    }
  });
})();
