const MOBILE_NAV_MAX = 900;
const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuButton && primaryNav) {
  const setMenu = (isOpen) => {
    primaryNav.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menuButton.textContent = isOpen ? "×" : "☰";
  };

  menuButton.addEventListener("click", () => {
    setMenu(!primaryNav.classList.contains("is-open"));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      setMenu(false);
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      primaryNav.classList.contains("is-open") &&
      !primaryNav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      setMenu(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > MOBILE_NAV_MAX) setMenu(false);
  });
}

const year = document.querySelector("[data-current-year]");
if (year) year.textContent = new Date().getFullYear();

// Keep externally hosted photos from leaving broken-image icons.
document.querySelectorAll("img[src^='https://images.unsplash.com']").forEach((image) => {
  image.addEventListener(
    "error",
    () => {
      image.classList.add("image-unavailable");
      image.alt = "Photo unavailable right now.";
    },
    { once: true },
  );
});

// Contact form.
// With a Web3Forms access key, messages go straight to the company inbox.
// Without one, the form falls back to opening the visitor's email app.
// Get a free key at https://web3forms.com (sign up with the company email).
const companyContactEmail = "faheemdlamini73@gmail.com";
const web3formsAccessKey = "";
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const fields = document.querySelector("#contact-fields");
  const note = document.querySelector("#form-note");
  const status = document.querySelector("#form-status");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const sendsDirectly = Boolean(web3formsAccessKey);

  if (sendsDirectly || companyContactEmail) {
    fields.disabled = false;
    note.hidden = true;
  }
  submitButton.textContent = sendsDirectly ? "Send message" : "Prepare email";
  contactForm.querySelector(".panel-intro").textContent = sendsDirectly
    ? "Fill in the form and we will reply by email."
    : "Fill in the form and your email app will open with the message ready to review and send.";

  const showStatus = (text, kind) => {
    status.textContent = text;
    status.dataset.kind = kind || "";
  };

  const openEmailApp = (values) => {
    const body = [
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Phone: ${values.get("phone") || "Not provided"}`,
      `Organisation: ${values.get("organisation") || "Not provided"}`,
      "",
      values.get("message"),
    ].join("\n");
    // encodeURIComponent writes spaces as %20; URLSearchParams would use "+",
    // which many mail apps show literally.
    window.location.href =
      `mailto:${companyContactEmail}` +
      `?subject=${encodeURIComponent(values.get("subject"))}` +
      `&body=${encodeURIComponent(body)}`;
    showStatus("Your email app should open with the message ready. Review it, then send.");
  };

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const values = new FormData(contactForm);
    if (values.get("botcheck")) return;

    if (!sendsDirectly) {
      if (companyContactEmail) openEmailApp(values);
      return;
    }

    submitButton.disabled = true;
    showStatus("Sending your message…");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3formsAccessKey,
          subject: `Website enquiry: ${values.get("subject")}`,
          from_name: "2GOOD website",
          replyto: values.get("email"),
          name: values.get("name"),
          email: values.get("email"),
          phone: values.get("phone") || "Not provided",
          organisation: values.get("organisation") || "Not provided",
          message: values.get("message"),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Send failed");
      contactForm.reset();
      showStatus("Thank you. Your message has been sent and we will reply by email.", "ok");
    } catch (error) {
      showStatus(
        `Sorry, your message could not be sent. Please try again or email ${companyContactEmail}.`,
        "error",
      );
    } finally {
      submitButton.disabled = false;
    }
  });
}

// Highlight the nav link for the section in view (home page only).
const pageSections = [...document.querySelectorAll("main [data-nav-section]")];
const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];

if ("IntersectionObserver" in window && pageSections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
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

  pageSections.forEach((section) => sectionObserver.observe(section));
}

// 3D effects: tilt toward the pointer, and a slower-moving hero background.
// Mouse/trackpad only, and off when the visitor prefers reduced motion.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (!reduceMotion && finePointer) {
  document
    .querySelectorAll(".principle, .program-card, .mosaic a, .photo-card, .side .panel")
    .forEach((card) => {
      card.classList.add("tilt");
      card.addEventListener("pointermove", (event) => {
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        card.style.transform =
          `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-4px)`;
        card.style.setProperty("--gx", `${x * 100}%`);
        card.style.setProperty("--gy", `${y * 100}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
}

const heroBackground = document.querySelector(".hero-bg");
if (heroBackground && !reduceMotion) {
  let parallaxQueued = false;
  const moveHero = () => {
    const offset = Math.min(window.scrollY, 1000) * 0.35;
    heroBackground.style.transform = `translate3d(0, ${offset}px, 0) scale(1.1)`;
    parallaxQueued = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!parallaxQueued) {
        parallaxQueued = true;
        requestAnimationFrame(moveHero);
      }
    },
    { passive: true },
  );
  moveHero();
}
