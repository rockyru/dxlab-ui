const REVEAL_SELECTORS = [
  ".home > section:not(.hero) > .wrap",
  ".intro-row",
  ".entry",
  ".story",
  ".repos a",
  ".bento-tile",
  ".related-card",
  ".faq details",
  ".site-closing-inner",
  ".footer-statement",
  ".page-intro",
  ".app-shell",
  ".contribute-shell",
  ".editorial-article > section",
].join(", ");

const STAGGER_PARENTS = new Set([
  "entries",
  "stories",
  "repos",
  "tools-bento",
  "related-grid",
]);

interface NavigatorPerf extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

function isLowPowerDevice(): boolean {
  const nav = navigator as NavigatorPerf;
  const lowCores =
    typeof nav.hardwareConcurrency === "number" &&
    nav.hardwareConcurrency > 0 &&
    nav.hardwareConcurrency <= 4;
  const lowRam =
    typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
  const saveData = Boolean(nav.connection?.saveData);
  return lowCores || lowRam || saveData;
}

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.server) return;

  const prefersReduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lite = isLowPowerDevice();
  if (lite) {
    document.documentElement.classList.add("motion-lite");
  }

  let revealObserver: IntersectionObserver | null = null;
  let heroObserver: IntersectionObserver | null = null;
  let heroCleanup: (() => void) | null = null;

  // Pause ambient animations when tab is hidden
  document.addEventListener("visibilitychange", () => {
    document.documentElement.classList.toggle("tab-hidden", document.hidden);
  });

  function setupScrollProgress() {
    let raf = 0;
    let lastProgress = -1;
    let lastScrolled = false;
    let headerEl: HTMLElement | null = null;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      if (Math.abs(progress - lastProgress) > 0.001) {
        lastProgress = progress;
        doc.style.setProperty("--scroll-progress", progress.toFixed(4));
      }

      const scrolled = window.scrollY > 10;
      if (scrolled !== lastScrolled) {
        lastScrolled = scrolled;
        headerEl = headerEl?.isConnected
          ? headerEl
          : document.querySelector<HTMLElement>(".header");
        headerEl?.classList.toggle("is-scrolled", scrolled);
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
  }

  function setupReveals() {
    revealObserver?.disconnect();
    if (prefersReduced()) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.classList.add("is-revealed");
      });
      return;
    }

    const candidates = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS),
    );
    const viewportH = window.innerHeight || 900;
    const siblingCounts = new WeakMap<Element, number>();

    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("is-revealed");
          revealObserver?.unobserve(el);
        }
      },
      {
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.04,
      },
    );

    for (const el of candidates) {
      if (el.closest(".story-track")) continue;

      const rect = el.getBoundingClientRect();
      const alreadyVisible = rect.top < viewportH * 0.94 && rect.bottom > 0;

      if (alreadyVisible) {
        el.removeAttribute("data-reveal");
        el.classList.add("is-revealed");
        continue;
      }

      const parent = el.parentElement;
      let idx = 0;
      if (parent) {
        const shouldStagger =
          Array.from(parent.classList).some((c) => STAGGER_PARENTS.has(c)) ||
          el.classList.contains("intro-row") ||
          el.tagName === "DETAILS";
        if (shouldStagger) {
          idx = siblingCounts.get(parent) ?? 0;
          siblingCounts.set(parent, idx + 1);
        }
      }

      el.setAttribute("data-reveal", "");
      el.style.setProperty("--stagger", String(Math.min(idx, 5)));
      revealObserver.observe(el);
    }
  }

  function setupHeroParallax() {
    heroCleanup?.();
    heroCleanup = null;
    heroObserver?.disconnect();
    heroObserver = null;

    const hero = document.querySelector<HTMLElement>(".home .hero");
    const art = hero?.querySelector<HTMLElement>(".circuit-art");
    if (!hero || !art) return;

    // Pause off-screen hero ambient animations to save GPU/CPU when scrolled past
    let heroVisible = true;
    heroObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        heroVisible = entry.isIntersecting;
        hero.classList.toggle("is-offscreen", !heroVisible);
      },
      { threshold: 0 },
    );
    heroObserver.observe(hero);

    // Skip pointer parallax on reduced-motion, low-power devices, or touch screens
    if (prefersReduced() || lite) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;
    let active = false;

    const tick = () => {
      if (!heroVisible || document.hidden) {
        raf = 0;
        return;
      }
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;
      art.style.setProperty("--mx", currentX.toFixed(4));
      art.style.setProperty("--my", currentY.toFixed(4));

      if (
        active ||
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const start = () => {
      if (!raf && heroVisible && !document.hidden) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (!heroVisible) return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      active = true;
      start();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      active = false;
      start();
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave, { passive: true });

    heroCleanup = () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }

  function initForRoute() {
    window.requestAnimationFrame(() => {
      setupReveals();
      setupHeroParallax();
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      doc.style.setProperty("--scroll-progress", progress.toFixed(4));
    });
  }

  setupScrollProgress();

  nuxtApp.hook("page:finish", initForRoute);
  nuxtApp.hook("app:mounted", initForRoute);
});
