(() => {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  // All content is visible without JavaScript. Only off-screen elements are
  // marked for reveal once a supported observer is ready.
  if (!reduce.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.06, rootMargin: "0px 0px -15px 0px" });
    for (const el of document.querySelectorAll(".reveal")) {
      if (el.getBoundingClientRect().top > window.innerHeight + 20) {
        observer.observe(el);
        el.classList.add("will-reveal");
      }
    }
    const showAll = () => {
      if (reduce.matches) {
        observer.disconnect();
        document.querySelectorAll(".will-reveal").forEach(el => el.classList.add("in-view"));
      }
    };
    if (typeof reduce.addEventListener === "function") reduce.addEventListener("change", showAll);
    document.addEventListener("focusin", (event) => {
      const area = event.target.closest && event.target.closest(".will-reveal");
      if (area) { area.classList.add("in-view"); observer.unobserve(area); }
    });
  }
  const mobile = document.querySelector(".mobile-menu");
  if (mobile) {
    mobile.addEventListener("click", event => {
      if (event.target.closest && event.target.closest("a")) mobile.open = false;
    });
    document.addEventListener("click", event => {
      if (mobile.open && !mobile.contains(event.target)) mobile.open = false;
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && mobile.open) {
        mobile.open = false;
        mobile.querySelector("summary").focus();
      }
    });
  }
  const targets = Array.from(document.querySelectorAll(".mainnav a[href^='#']"))
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(x => x.section);
  let frame = null;
  const refresh = () => {
    frame = null;
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const position = Math.max(0, Math.min(1, max ? window.scrollY / max : 0));
    document.documentElement.style.setProperty("--progress", (position * 100).toFixed(3) + "%");
    let active = null;
    const threshold = Math.min(240,window.innerHeight * .35);
    for (const item of targets) if (item.section.getBoundingClientRect().top <= threshold) active = item;
    for (const item of targets) {
      if (item === active) item.link.setAttribute("aria-current", "location");
      else item.link.removeAttribute("aria-current");
    }
  };
  const enqueue = () => {
    if (frame === null) frame = requestAnimationFrame(refresh);
  };
  window.addEventListener("scroll", enqueue, { passive: true });
  window.addEventListener("resize", enqueue, { passive: true });
  window.addEventListener("load", enqueue, { once: true });
  enqueue();
})();
