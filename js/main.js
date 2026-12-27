/**
 * Executive Principal Portfolio - Interactive Behavior
 * Clean vanilla JavaScript with zero external dependencies.
 */

(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const backToTopBtn = document.getElementById("back-to-top");

  // 1. Header Scroll State & Active Section Tracking
  function updateScrollState() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("scrolled", scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 420);
    }

    let currentId = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === "#" + currentId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // 2. Mobile Navigation Drawer
  function setDrawerOpen(isOpen) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.hidden = !isOpen;
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!currentlyOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  // 3. Back to Top
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 4. Subtle Scroll Reveal Animations
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // 5. Academic Contributions Filter Tabs
  const filterButtons = document.querySelectorAll(".filter-btn");
  const contributionItems = document.querySelectorAll(".contribution-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      contributionItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        const shouldShow = selectedFilter === "all" || category === selectedFilter;
        item.hidden = !shouldShow;
      });
    });
  });

  // 6. Gallery Lightbox Modal
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const galleryTriggers = document.querySelectorAll(".gallery-trigger");

  let lastFocusedTrigger = null;

  function openLightbox(trigger) {
    if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxCaption) return;
    lastFocusedTrigger = trigger;
    lightboxImg.src = trigger.getAttribute("data-full") || "";
    lightboxImg.alt = trigger.querySelector("img")?.alt || "";
    lightboxTitle.textContent = trigger.getAttribute("data-title") || "";
    lightboxCaption.textContent = trigger.getAttribute("data-caption") || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lightboxImg) lightboxImg.src = "";
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  galleryTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      setDrawerOpen(false);
    }
  });

  // 7. Contact Inquiry Form Handling
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = contactForm.querySelector("#sender-name")?.value.trim() || "";
      const email = contactForm.querySelector("#sender-email")?.value.trim() || "";
      const subject = contactForm.querySelector("#inquiry-subject")?.value.trim() || "";
      const message = contactForm.querySelector("#inquiry-message")?.value.trim() || "";

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !subject || !message) {
        formFeedback.textContent =
          "Please complete all fields with a valid email address before submitting.";
        formFeedback.className = "form-feedback error";
        return;
      }

      formFeedback.textContent =
        "Thank you, " +
        name +
        ". Your inquiry has been recorded for the Principal's Office (demonstration mode).";
      formFeedback.className = "form-feedback success";
      contactForm.reset();
    });
  }
})();
