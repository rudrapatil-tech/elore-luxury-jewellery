
// ÉLORÉ — Website interactions

// 1. INTRO ANIMATION

const intro = document.getElementById("intro");
const skipIntro = document.getElementById("skipIntro");

let introClosed = false;

function closeIntro() {
  if (introClosed || !intro) return;

  introClosed = true;
  intro.style.opacity = "0";
  intro.style.pointerEvents = "none";

  setTimeout(() => {
    intro.style.display = "none";
  }, 850);
}

if (skipIntro) {
  skipIntro.addEventListener("click", closeIntro);
}

setTimeout(closeIntro, 4000);


// 2. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach((element) => {
    observer.observe(element);
  });

} else {

  revealElements.forEach((element) => {
    element.classList.add("visible");
  });

}


// 3. NAVIGATION ACTIVE STATE

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

  });

});


// 4. COLLECTION CARD INTERACTIONS

const cards = document.querySelectorAll(".collection-card");

cards.forEach((card) => {

  card.addEventListener("click", () => {

    card.classList.add("selected");

    setTimeout(() => {
      card.classList.remove("selected");
    }, 500);

  });

});


// 5. CONSOLE BRAND MESSAGE

console.log(
  "%c ÉLORÉ ",
  "background:#25162d;color:#d5b477;font-size:25px;padding:12px;"
);

console.log("The Future of Fine Jewellery.");
