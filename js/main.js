(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Render icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Theme toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("lsp-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("lsp-theme", next);
    });
  }

  // Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  const copyText = document.getElementById("copy-email-text");
  if (copyBtn && copyText) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "leeparkinson@protonmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyText.textContent = "Copied!";
        setTimeout(() => {
          copyText.textContent = "Copy email";
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Smooth scrolling (Lenis + GSAP ScrollTrigger)
  let lenis = null;
  const hasGSAP = typeof window.gsap !== "undefined";

  if (hasGSAP && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (!prefersReducedMotion && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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

  // Smooth anchor jumps
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.0 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Subtle GSAP animations
  if (hasGSAP && !prefersReducedMotion) {
    gsap.from(".hero-anim", {
      y: 18,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: "power2.out",
    });

    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.from(el, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    });

    // Active navbar pill sync
    const navLinks = document.querySelectorAll(".nav-link");
    document.querySelectorAll("main section[id]").forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (!self.isActive) return;
          const id = section.getAttribute("id");
          const exists = Array.from(navLinks).some((l) => l.getAttribute("data-section") === id);
          if (exists) {
            navLinks.forEach((l) => {
              l.classList.toggle("active", l.getAttribute("data-section") === id);
            });
          }
        },
      });
    });

    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
    });
  }
})();
