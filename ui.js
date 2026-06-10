/* ui.js — nav active state + reveal-on-scroll. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", () => {
    // reveal on scroll
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));

    // nav active link by section in view
    const links = [...document.querySelectorAll(".nav-links a[data-sec]")];
    const map = {};
    links.forEach(a => { const id = a.dataset.sec; const s = document.getElementById(id); if (s) map[id] = a; });
    const secs = Object.keys(map).map(id => document.getElementById(id));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.classList.remove("active"));
          const a = map[e.target.id];
          a && a.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(s => s && spy.observe(s));
  });
})();
