// FAQ accordion
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".faq-q");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      item.classList.toggle("is-open");
    });
  });
});

// Scroll-triggered reveal animations (Apple-LP style)
document.addEventListener("DOMContentLoaded", () => {
  // Target selectors that should reveal on scroll
  const revealSelectors = [
    ".hero-text",
    ".hero-visual",
    ".feature-item",
    ".concept-text",
    ".concept-image",
    ".reasons .eyebrow",
    ".reasons .section-title",
    ".reason-card",
    ".course .eyebrow",
    ".course .section-title",
    ".course-card",
    ".course-more",
    ".env-image",
    ".env-text",
    ".voice .eyebrow",
    ".voice .section-title",
    ".voice-card",
    ".voice-dots",
    ".faq-head",
    ".faq-item",
    ".cta-text",
    ".cta-action",
  ];

  const targets = document.querySelectorAll(revealSelectors.join(","));
  targets.forEach((el, i) => {
    el.classList.add("reveal");
    // Stagger items inside the same row
    const parent = el.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter((c) =>
        c.classList.contains("reveal")
      );
      const idx = siblings.indexOf(el);
      if (idx >= 0) {
        el.style.transitionDelay = `${idx * 90}ms`;
      }
    }
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  targets.forEach((el) => io.observe(el));
});

// Subtle parallax on hero visual
document.addEventListener("DOMContentLoaded", () => {
  const heroVisual = document.querySelector(".hero-visual img");
  if (!heroVisual) return;
  let raf = null;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const y = window.scrollY;
      // Cap movement so it doesn't drift too far
      const offset = Math.min(y * 0.08, 40);
      heroVisual.style.transform = `translateY(${offset}px)`;
      raf = null;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
});
