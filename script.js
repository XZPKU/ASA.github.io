"use strict";

document.documentElement.classList.add("js");

// An unpublished paper has no destination. Filling its href later enables it.
document.querySelectorAll("[data-pending-link]").forEach((link) => {
  const available = Boolean((link.getAttribute("href") || "").trim());
  if (available) {
    link.classList.remove("disabled");
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    link.querySelector(".pending-label")?.remove();
  } else {
    link.classList.add("disabled");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
    link.addEventListener("click", (event) => event.preventDefault());
  }
});

const toggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".nav-links");
if (toggle && navigation) {
  const closeMenu = () => {
    navigation.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    navigation.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 621px)").addEventListener("change", closeMenu);
}

const carousel = document.querySelector("#benchmark-carousel");
if (carousel) {
  const slides = Array.from(carousel.querySelectorAll(".benchmark-slide"));
  const previous = document.querySelector("[data-carousel-prev]");
  const next = document.querySelector("[data-carousel-next]");
  const status = document.querySelector("[data-carousel-status]");
  let activeSlide = 0;

  const updateCarousel = () => {
    activeSlide = Math.min(
      slides.length - 1,
      Math.max(0, Math.round(carousel.scrollLeft / carousel.clientWidth))
    );
    if (previous) previous.disabled = activeSlide === 0;
    if (next) next.disabled = activeSlide === slides.length - 1;
    if (status) {
      const firstBenchmark = activeSlide * 2 + 1;
      const lastBenchmark = Math.min(firstBenchmark + 1, slides.length * 2);
      status.textContent = `Benchmarks ${firstBenchmark}–${lastBenchmark} of ${slides.length * 2}`;
    }
  };

  const showSlide = (index) => {
    const slide = slides[index];
    if (!slide) return;
    carousel.scrollTo({
      left: carousel.scrollLeft + slide.getBoundingClientRect().left - carousel.getBoundingClientRect().left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  };

  previous?.addEventListener("click", () => showSlide(activeSlide - 1));
  next?.addEventListener("click", () => showSlide(activeSlide + 1));
  carousel.addEventListener("scroll", updateCarousel, { passive: true });
  window.addEventListener("resize", updateCarousel);
  updateCarousel();
}

// Progressive enhancement: native anchors and all content work without JS.
if ("IntersectionObserver" in window && navigation) {
  const links = Array.from(navigation.querySelectorAll('a[href^="#"]'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-12% 0px -65% 0px", threshold: 0 });
  links.forEach((link) => {
    const section = document.getElementById(link.getAttribute("href").slice(1));
    if (section) observer.observe(section);
  });
}
