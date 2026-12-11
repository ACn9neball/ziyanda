document.addEventListener("DOMContentLoaded", () => {
  /*
   * START OF ATTRIBUTION
   * Title: JavaScript Date getFullYear() Method
   * Source: [https://w3schools.com]
   * License: Educational / Open Source (Fair Use for Academic Projects).
   * Adapted for use in this project to dynamically update the copyright year across all page footers.
   * END OF ATTRIBUTION
   */
  // 1. Dynamically update the copyright year in the footer across all pages
  const yearNodes = document.querySelectorAll(".year");
  yearNodes.forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  /*
   * START OF ATTRIBUTION
   * Title: How TO - Mobile Navigation Menu & Element.classList.toggle()
   * Source: [https://w3schools.com]
   * License: Educational / Open Source (Fair Use for Academic Projects).
   * Adapted for use in this project to toggle the responsive mobile menu and update ARIA accessibility states.
   * END OF ATTRIBUTION
   */
  // 2. Handle the responsive mobile navigation menu toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  if (menuToggle && mainNav) {
    // Toggle the 'open' class and update accessibility attributes and icon on click
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu",
      );
    });

    // Automatically close the mobile menu after a user clicks a navigation link
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  /*
   * START OF ATTRIBUTION
   * Title: Element: scrollIntoView() method
   * Source: [https://mozilla.org]
   * License: CC-BY-SA 2.5 / Educational (Fair Use for Academic Projects).
   * Adapted for use in this project to smoothly center form submission notices inside the user's viewport.
   * END OF ATTRIBUTION
   */
  // 3. Helper function to reveal a form's confirmation notice and scroll it into view
  function showNotice(form) {
    const notice = form.querySelector(".notice");
    if (!notice) return;
    notice.hidden = false; // Unhide the element if the HTML hidden attribute is present
    notice.classList.add("visible");
    notice.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /*
   * START OF ATTRIBUTION
   * Title: Event: preventDefault() method & HTMLFormElement: reset() method
   * Source: [https://mozilla.org]
   * License: CC-BY-SA 2.5 / Educational (Fair Use for Academic Projects).
   * Adapted for use in this project to handle client-side Quote and Contact form submissions without reloading the page.
   * END OF ATTRIBUTION
   */
  // 4. Intercept the Quote Request form submission, display confirmation, and reset inputs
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

  // 5. Intercept the Contact form submission, display confirmation, and reset inputs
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
