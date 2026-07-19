// =============================================================
// Small helper — do people want reduced motion? respect it.
// =============================================================
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// =============================================================
// 1. NAVBAR — solid background once you scroll past the hero
// =============================================================
const navbar = document.getElementById("navbar");

function handleNavScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", handleNavScroll);
handleNavScroll();

// =============================================================
// 2. MOBILE MENU TOGGLE
// =============================================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
});

// close the mobile menu whenever a link is tapped
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// =============================================================
// 3. HERO TERMINAL — types out a little Python snippet, then
//    swaps in a syntax-highlighted version once it's done
// =============================================================
const typedCodeEl = document.getElementById("typedCode");

const plainScript = `uswa = {
    "role": "student & aspiring developer",
    "learning": ["Python", "Generative AI"],
    "status": "building my first project"
}`;

const highlightedScript = `<span class="tok-kw">uswa</span> = {
    "role": <span class="tok-str">"student & aspiring developer"</span>,
    "learning": [<span class="tok-str">"Python"</span>, <span class="tok-str">"Generative AI"</span>],
    "status": <span class="tok-str">"building my first project"</span>
}`;

function typeScript(text, el, speed = 28) {
  let i = 0;
  el.textContent = "";

  function step() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(step, speed);
    } else {
      // swap in the colorized version once typing finishes
      el.innerHTML = highlightedScript;
    }
  }
  step();
}

if (typedCodeEl) {
  if (prefersReducedMotion) {
    typedCodeEl.innerHTML = highlightedScript;
  } else {
    // small delay so it starts after the hero has faded in
    setTimeout(() => typeScript(plainScript, typedCodeEl), 500);
  }
}

// =============================================================
// 4. SCROLL REVEAL — fade/slide sections in as they enter view
// =============================================================
const revealEls = document.querySelectorAll(".reveal");

if (prefersReducedMotion) {
  revealEls.forEach((el) => el.classList.add("in-view"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
}