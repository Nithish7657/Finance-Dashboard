const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const themeBtn = document.getElementById("themeBtn");
const searchInput = document.getElementById("searchInput");
const KEY = "premium-finance-theme";

function setTheme(mode) {
  document.body.classList.toggle("dark", mode === "dark");
  if (themeBtn) themeBtn.textContent = mode === "dark" ? "Light Mode" : "Dark Mode";
  localStorage.setItem(KEY, mode);
}

setTheme(localStorage.getItem(KEY) || "light");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    setTheme(next);
  });
}

if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

document.addEventListener("click", (e) => {
  if (!sidebar || !menuBtn) return;
  const withinSidebar = sidebar.contains(e.target);
  const withinButton = menuBtn.contains(e.target);
  if (window.innerWidth <= 1120 && !withinSidebar && !withinButton) {
    sidebar.classList.remove("open");
  }
});

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.toLowerCase().trim();
    document.querySelectorAll(".section-block, .stat-card, .insight-card").forEach((el) => {
      const text = el.textContent.toLowerCase();
      el.style.display = q === "" || text.includes(q) ? "" : "none";
    });
  });
}

function formatCount(value, prefix = "", suffix = "") {
  const num = Math.round(Number(value) || 0);
  return `${prefix}${num.toLocaleString()}${suffix}`;
}

function animateCount(el) {
  const target = Number(el.dataset.count || 0);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  const duration = 1400;
  const start = 0;
  let startTime = null;

  function frame(now) {
    if (!startTime) startTime = now;
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * eased);
    el.textContent = formatCount(current, prefix, suffix);
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      el.textContent = formatCount(target, prefix, suffix);
    }
  }

  requestAnimationFrame(frame);
}

const revealItems = document.querySelectorAll(".reveal, .slide-in, .chart, .mini-bar");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      entry.target.querySelectorAll?.(".count-up").forEach((el) => {
        if (!el.dataset.counted) {
          el.dataset.counted = "true";
          animateCount(el);
        }
      });

      if (entry.target.classList.contains("reveal")) {
        entry.target.querySelectorAll(".count-up").forEach((el) => {
          if (!el.dataset.counted) {
            el.dataset.counted = "true";
            animateCount(el);
          }
        });
      }
    }
  });
}, { threshold: 0.18 });

revealItems.forEach((item) => observer.observe(item));

document.querySelectorAll(".count-up").forEach((el) => {
  el.textContent = el.dataset.prefix ? `${el.dataset.prefix}0${el.dataset.suffix || ""}` : `0${el.dataset.suffix || ""}`;
});

window.addEventListener("load", () => {
  document.querySelectorAll(".reveal.visible, .chart.visible, .mini-bar.visible, .slide-in").forEach((el) => {
    el.querySelectorAll?.(".count-up").forEach((countEl) => {
      if (!countEl.dataset.counted) {
        countEl.dataset.counted = "true";
        animateCount(countEl);
      }
    });
  });
});

/* Ensure counts run if user scrolls to a section later */
setTimeout(() => {
  document.querySelectorAll(".count-up").forEach((el) => {
    const parentVisible = el.closest(".reveal, .slide-in, .chart, .mini-bar");
    if (!parentVisible || parentVisible.classList.contains("visible")) {
      if (!el.dataset.counted) {
        el.dataset.counted = "true";
        animateCount(el);
      }
    }
  });
}, 400);
