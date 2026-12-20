
document.addEventListener("DOMContentLoaded", () => {

  // LUCIDE ICONS
  if (window.lucide) {
    lucide.createIcons();
  }

  // PAGE LOADER
  const loader = document.getElementById("loader");

  function hideLoader() {
    if (loader) loader.classList.add("hidden");
  }

  window.addEventListener("load", hideLoader);
  setTimeout(hideLoader, 2500);

  // HEADER SCROLL EFFECT
  const header = document.getElementById("header");

  function updateHeader() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // SCROLL PROGRESS BAR
  const progress = document.getElementById("progress");

  function updateProgress() {
    if (!progress) return;

    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progress.style.width = percentage + "%";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });

  // MOBILE MENU
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const menuClose = document.getElementById("menuClose");

  function openMenu() {
    if (!menu || !burger) return;

    menu.classList.add("open");
    burger.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    if (!menu || !burger) return;

    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  if (burger) {
    burger.addEventListener("click", () => {
      menu && menu.classList.contains("open")
        ? closeMenu()
        : openMenu();
    });
  }

  if (menuClose) {
    menuClose.addEventListener("click", closeMenu);
  }

  if (menu) {
    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(
    ".reveal, .fade-up"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // WISHLIST
  const wishlistButtons = document.querySelectorAll(".wish");
  const wishCount = document.getElementById("wishCount");

  let totalWishes = 0;

  wishlistButtons.forEach(button => {
    button.addEventListener("click", () => {
      const isActive = button.classList.toggle("active");

      totalWishes += isActive ? 1 : -1;

      if (wishCount) {
        wishCount.textContent = totalWishes;
      }

      const icon = button.querySelector("svg");

      button.setAttribute(
        "aria-pressed",
        isActive ? "true" : "false"
      );
    });
  });

  // NEWSLETTER DEMO
  const newsForm = document.getElementById("newsForm");
  const emailInput = document.getElementById("email");
  const formMsg = document.getElementById("formMsg");

  if (newsForm && emailInput && formMsg) {
    newsForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!emailInput.checkValidity()) {
        emailInput.reportValidity();
        return;
      }

      formMsg.textContent =
        "Thank you for joining the ÉLORÉ world! ✦";

      emailInput.value = "";
    });
  }

  // CUSTOM CURSOR — DESKTOP ONLY
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (finePointer && cursorDot && cursorRing) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    document.addEventListener("mousemove", event => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      cursorDot.style.transform =
        `translate(${mouseX - 2}px, ${mouseY - 2}px)`;
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      cursorRing.style.transform =
        `translate(${ringX - 16}px, ${ringY - 16}px)`;

      requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll("a, button").forEach(element => {
      element.addEventListener("mouseenter", () => {
        cursorRing.style.width = "48px";
        cursorRing.style.height = "48px";
      });

      element.addEventListener("mouseleave", () => {
        cursorRing.style.width = "32px";
        cursorRing.style.height = "32px";
      });
    });
  }

  // HERO PARALLAX
  const hero = document.querySelector(".hero");
  const heroImage = document.querySelector(".hero-image");

  if (hero && heroImage && finePointer) {
    hero.addEventListener("mousemove", event => {
      const rect = hero.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      heroImage.style.transform =
        `scale(1.1) translate(${x * -12}px, ${y * -12}px)`;
    });

    hero.addEventListener("mouseleave", () => {
      heroImage.style.transform = "scale(1.08)";
    });
  }

  // FLOATING SPARKLES
  const sparkleContainer = document.getElementById("sparkles");

  if (sparkleContainer && window.matchMedia(
    "(prefers-reduced-motion: no-preference)"
  ).matches) {
    for (let i = 0; i < 18; i++) {
      const sparkle = document.createElement("span");

      sparkle.className = "sparkle";
      sparkle.style.left = Math.random() * 100 + "%";
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.animationDelay = Math.random() * 4 + "s";
      sparkle.style.animationDuration =
        (2 + Math.random() * 3) + "s";

      sparkleContainer.appendChild(sparkle);
    }
  }

  // SMOOTH ANCHOR NAVIGATION
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        closeMenu();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // PARALLAX ELEMENTS
  const parallaxElements = document.querySelectorAll("[data-speed]");

  if (finePointer) {
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;

      parallaxElements.forEach(element => {
        const speed = Number(element.dataset.speed) || 0;

        element.style.backgroundPositionY =
          `calc(50% + ${scrollY * speed}px)`;
      });
    }, { passive: true });
  }

  console.log("ÉLORÉ website successfully initialized ✦");

});
