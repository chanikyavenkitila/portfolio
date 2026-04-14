/* ============================================================
   V. CHANIKYA — PORTFOLIO JAVASCRIPT
   File: script.js
   ============================================================ */

/* ── 1. CUSTOM CURSOR ── */
const cursor = document.getElementById("cursor");
const cursorFollower = document.getElementById("cursorFollower");

let mouseX = 0,
  mouseY = 0; // real mouse position
let followX = 0,
  followY = 0; // follower (lerped) position

// Move dot cursor instantly
document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX - 5 + "px";
  cursor.style.top = mouseY - 5 + "px";
});

// Animate follower ring with smooth lerp
function animateFollower() {
  followX += (mouseX - followX - 16) * 0.12;
  followY += (mouseY - followY - 16) * 0.12;
  cursorFollower.style.left = followX + "px";
  cursorFollower.style.top = followY + "px";
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Scale cursor on interactive elements
document.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "scale(2.5)";
    cursorFollower.style.transform = "scale(1.5)";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "scale(1)";
    cursorFollower.style.transform = "scale(1)";
  });
});

/* ── 2. SCROLL REVEAL ── */
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // stagger each card slightly
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ── 3. ACTIVE NAV HIGHLIGHT ── */
const allSections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  allSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 200) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.style.color =
      link.getAttribute("href") === "#" + currentSection ? "var(--accent)" : "";
  });
});
