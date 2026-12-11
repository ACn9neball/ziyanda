document.addEventListener("DOMContentLoaded", () => {
  // 1. Footer year - all pages
  const yearNodes = document.querySelectorAll(".year");
  yearNodes.forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  // 2. FIXED: Mobile menu toggle - was missing
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu",
      );
    });

    // Close menu when a link is clicked
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // 3. FIXED: Helper to show notice - works with both hidden + .visible
  function showNotice(form) {
    const notice = form.querySelector(".notice");
    if (!notice) return;
    notice.hidden = false; // FIXED: removes hidden attribute
    notice.classList.add("visible");
    notice.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // 4. Quote form - works with class OR id
  const quoteForm =
    document.querySelector("#quote-form") ||
    document.querySelector(".quote-form");
  if (quoteForm) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      showNotice(quoteForm);
      quoteForm.reset();
    });
  }

  // 5. Contact form - works with class OR id
  const contactForm =
    document.querySelector("#contact-form") ||
    document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      showNotice(contactForm);
      contactForm.reset();
    });
  }
});

