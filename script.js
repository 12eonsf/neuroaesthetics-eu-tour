const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(item);
});

const header = document.querySelector(".site-header");

window.addEventListener(
  "scroll",
  () => {
    const opacity = Math.min(window.scrollY / 420, 1);
    header.style.background = `rgba(18, 12, 9, ${0.18 + opacity * 0.78})`;
    header.style.backdropFilter = opacity > 0.08 ? "blur(14px)" : "none";
  },
  { passive: true }
);
