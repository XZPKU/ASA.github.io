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
