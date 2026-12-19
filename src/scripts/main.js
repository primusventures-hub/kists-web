document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");
  const ro = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); ro.unobserve(e.target); } });
  }, { threshold: 0.12 });
  reveals.forEach((el) => ro.observe(el));

  const counters = document.querySelectorAll("[data-count]");
  const co = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, target = Number(el.dataset.count), suffix = el.dataset.suffix || "";
      let current = 0, step = Math.max(1, Math.ceil(target / 40));
      const t = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = `${target}${suffix}`; clearInterval(t); }
        else el.textContent = `${current}${suffix}`;
      }, 28);
      co.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach((el) => co.observe(el));

  const btns = document.querySelectorAll(".filter-btn[data-filter]");
  const items = document.querySelectorAll(".research-item");
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    const f = b.dataset.filter;
    items.forEach((c) => { c.style.display = (f === "all" || c.dataset.category === f) ? "block" : "none"; });
  }));

  const modal = document.getElementById("insight-modal");
  document.querySelectorAll("[data-modal-title]").forEach((t) => t.addEventListener("click", () => {
    document.getElementById("modal-title").textContent = t.dataset.modalTitle;
    document.getElementById("modal-body").textContent = t.dataset.modalBody;
    modal.classList.add("open");
  }));
  document.getElementById("modal-close")?.addEventListener("click", () => modal.classList.remove("open"));
  modal?.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
});
