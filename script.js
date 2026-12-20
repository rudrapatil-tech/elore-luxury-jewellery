document.addEventListener("DOMContentLoaded", () => {

  // INITIALIZE LUCIDE ICONS
  if (window.lucide) {
    lucide.createIcons();
  }

  // PAGE LOADER
  const loader = document.getElementById("loader");

  const hideLoader = () => {
    if (loader) loader.classList.add("hidden");
  };

  window.addEventListener("load", hideLoader);
  setTimeout(hideLoader, 2500);

  // STICKY NAVIGATION
  const header = document.getElementById("header");

  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // MOBILE MENU
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileClose = document.getElementById("mobileClose");
  const mobileLinks = mobileMenu.querySelectorAll("a");

  function openMenu() {
    mobileMenu.classList.add("open");
    document.body.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");
  }

  function closeMenu() {
    mobileMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  menuToggle.addEventListener("click", () => {
    if (mobileMenu.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileClose.addEventListener("click", closeMenu);

  mobileLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(element => element.classList.add("visible"));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach((element, index) => {
      const siblings = element.parentElement
        ? Array.from(element.parentElement.children)
          .filter(child => child.classList.contains("reveal"))
        : [];

      if (siblings.length > 1) {
        element.style.transitionDelay = `${siblings.indexOf(element) * 100}ms`;
      }

      observer.observe(element);
    });
  }

  // WISHLIST INTERACTION
  const wishlistButtons = document.querySelectorAll(".wishlist");

  wishlistButtons.forEach(button => {
    button.addEventListener("click", () => {
      const active = button.classList.toggle("active");

      button.setAttribute(
        "aria-label",
        active ? "Remove from wishlist" : "Add to wishlist"
      );
    });
  });

  // CUSTOM CURSOR - DESKTOP ONLY
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorOutline = document.querySelector(".cursor-outline");

  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (finePointer && cursorDot && cursorOutline && !prefersReducedMotion) {

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    document.addEventListener("mousemove", event => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    function animateCursor() {
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;

      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;

      requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll("a, button").forEach(element => {
      element.addEventListener("mouseenter", () => {
        cursorOutline.classList.add("hovered");
      });

      element.addEventListener("mouseleave", () => {
        cursorOutline.classList.remove("hovered");
      });
    });
  }

  // NEWSLETTER DEMO
  const newsletterForm = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("emailInput");
  const newsletterMessage = document.getElementById("newsletterMessage");

  newsletterForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    newsletterMessage.textContent =
      "THANK YOU FOR YOUR INTEREST IN AURELLE.";

    newsletterMessage.style.color = "#80633f";
    emailInput.value = "";
  });

  // SUBTLE HERO PARALLAX
  const hero = document.querySelector(".hero");
  const heroImage = document.querySelector(".hero-image");

  if (!prefersReducedMotion && finePointer) {
    window.addEventListener("scroll", () => {
      const scrollPosition = window.scrollY;

      if (scrollPosition < hero.offsetHeight) {
        heroImage.style.backgroundPositionY =
          `calc(43% + ${scrollPosition * 0.035}px)`;
      }
    }, { passive: true });
  }

  // SMOOTH ANCHOR NAVIGATION
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", event => {
      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start"
        });
      }
    });
  });

});
