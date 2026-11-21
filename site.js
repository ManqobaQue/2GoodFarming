const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const pageSections = [...document.querySelectorAll("main [data-nav-section]")];
const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];

if (menuButton && primaryNav) {
  const closeMenu = () => {
    primaryNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    menuButton.textContent = "☰";
  };

  menuButton.addEventListener("click", () => {
    const isOpen = !primaryNav.classList.contains("is-open");
    primaryNav.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      primaryNav.classList.contains("is-open") &&
      !primaryNav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 650) closeMenu();
  });
}

const year = document.querySelector("[data-current-year]");
if (year) year.textContent = new Date().getFullYear();

// Keep externally hosted gallery photos from leaving broken-image icons.
document.querySelectorAll(".gallery-card img, .gallery-page-card img").forEach((image) => {
  image.addEventListener("error", () => {
    image.classList.add("image-unavailable");
    image.alt = "Image unavailable — open the linked KZN DARD story to view the photo.";
  }, { once: true });
});

// Add the verified company email here to enable the contact form.
const companyContactEmail = "";
const contactForm = document.querySelector("#contact-form");
const contactFormStatus = document.querySelector("#form-status");

if (contactForm && contactFormStatus) {
  if (companyContactEmail) {
    contactFormStatus.textContent =
      "Submitting opens a pre-addressed email in your default mail app for you to review and send.";
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!companyContactEmail) {
      contactFormStatus.textContent =
        "The company email address has not been confirmed, so this message cannot be sent yet.";
      return;
    }

    const values = new FormData(contactForm);
    const name = values.get("name");
    const email = values.get("email");
    const phone = values.get("phone") || "Not provided";
    const organisation = values.get("organisation") || "Not provided";
    const subject = values.get("subject");
    const message = values.get("message");
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Organisation: ${organisation}`,
      "",
      "Message:",
      message,
    ].join("\n");
    const mailto = new URL(`mailto:${companyContactEmail}`);
    mailto.searchParams.set("subject", subject);
    mailto.searchParams.set("body", body);
    window.location.href = mailto.toString();
    contactFormStatus.textContent =
      "Your email app should open with the message ready. Review it, then send.";
  });
}

if ("IntersectionObserver" in window && pageSections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.hash === `#${entry.target.id}`) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-25% 0px -65% 0px" },
  );

  pageSections.forEach((section) => observer.observe(section));
}
