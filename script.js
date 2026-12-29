
/* =========================================
   SREEHARI® PORTFOLIO
   Interactive Experience
========================================= */


/* =========================================
   01. EDIT YOUR PROJECTS HERE
========================================= */

const projects = [

  {
    title: "MindCare",
    category: "Product Design · AI · UX",
    year: "2026",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400&q=85",
    link: "#",
    number: "01"
  },

  {
    title: "CREA Studios",
    category: "Brand Identity · Web Design",
    year: "2026",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400&q=85",
    link: "#",
    number: "02"
  },

  {
    title: "Ninai",
    category: "Digital Experience · Development",
    year: "2026",
    image: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=1400&q=85",
    link: "#",
    number: "03"
  },

  {
    title: "Swiggy Rewards",
    category: "Product Design · UX Strategy",
    year: "2025",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=85",
    link: "#",
    number: "04"
  },

  {
    title: "Namma BMTC",
    category: "UX Research · Mobile Experience",
    year: "2025",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1400&q=85",
    link: "#",
    number: "05"
  },

  {
    title: "SIH Project",
    category: "Product Design · Innovation",
    year: "2025",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400&q=85",
    link: "#",
    number: "06"
  }

];


/* =========================================
   02. GENERATE PROJECT CARDS
========================================= */

const projectGrid = document.getElementById("projects-grid");

function renderProjects() {

  projectGrid.innerHTML = projects.map((project) => `

    <a
      href="${project.link}"
      class="project-card reveal"
      aria-label="View ${project.title}"
    >

      <div class="project-image">

        <img
          src="${project.image}"
          alt="${project.title} project preview"
          loading="lazy"
          decoding="async"
        >

        <div class="project-overlay">
          <span>EXPLORE PROJECT ${project.number}</span>
          <b>↗</b>
        </div>

      </div>

      <div class="project-meta">

        <div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-category">${project.category}</p>
        </div>

        <span class="project-year">${project.year}</span>

      </div>

    </a>

  `).join("");

}

renderProjects();


/* =========================================
   03. PRELOADER
========================================= */

const preloader = document.querySelector(".preloader");
const loaderCounter = document.querySelector(".loader-counter");

let count = 0;

const loadingInterval = setInterval(() => {

  count += Math.floor(Math.random() * 15) + 5;

  if (count >= 100) {
    count = 100;
    clearInterval(loadingInterval);
  }

  loaderCounter.textContent = String(count).padStart(2, "0");

}, 80);

window.addEventListener("load", () => {

  clearInterval(loadingInterval);
  loaderCounter.textContent = "100";

  setTimeout(() => {
    preloader.classList.add("done");
    document.body.classList.add("loaded");
    initializeReveals();
  }, 400);

});


/* =========================================
   04. NAVBAR SCROLL EFFECT
========================================= */

const navbar = document.querySelector(".navbar");

function updateNavbar() {

  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

}

window.addEventListener("scroll", updateNavbar, {
  passive: true
});

updateNavbar();


/* =========================================
   05. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");

function closeMenu() {

  menuToggle.classList.remove("active");
  mobileMenu.classList.remove("open");
  document.body.classList.remove("menu-open");

  menuToggle.setAttribute("aria-expanded", "false");

}

menuToggle.addEventListener("click", () => {

  const isOpen = mobileMenu.classList.toggle("open");

  menuToggle.classList.toggle("active", isOpen);

  document.body.classList.toggle("menu-open", isOpen);

  menuToggle.setAttribute("aria-expanded", String(isOpen));

});

mobileLinks.forEach(link => {

  link.addEventListener("click", closeMenu);

});

window.addEventListener("resize", () => {

  if (window.innerWidth > 600) {
    closeMenu();
  }

});


/* =========================================
   06. SCROLL REVEAL ANIMATIONS
========================================= */

let revealObserver;

function initializeReveals() {

  const revealElements = document.querySelectorAll(".reveal");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

    return;
  }

  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  revealElements.forEach(element => {

    if (!element.classList.contains("visible")) {
      revealObserver.observe(element);
    }

  });

}

// Run again after dynamic content generation
initializeReveals();


/* =========================================
   07. CUSTOM CURSOR
========================================= */

const cursor = document.querySelector(".custom-cursor");

const finePointer = window.matchMedia("(pointer: fine)").matches;

if (finePointer) {

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  window.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursor.style.opacity = "1";

  });

  function animateCursor() {

    cursorX += (mouseX - cursorX) * 0.18;
    cursorY += (mouseY - cursorY) * 0.18;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(animateCursor);

  }

  animateCursor();

  document.addEventListener("mouseover", (event) => {

    const interactive = event.target.closest("a, button");

    cursor.classList.toggle("active", !!interactive);

  });

  document.addEventListener("mouseout", (event) => {

    if (!event.relatedTarget) {
      cursor.style.opacity = "0";
    }

  });

}


/* =========================================
   08. SMOOTH ANCHOR SCROLLING
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", (event) => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start"
    });

  });

});


/* =========================================
   09. IMAGE FALLBACK
========================================= */

document.addEventListener("error", (event) => {

  if (event.target.tagName === "IMG") {

    event.target.style.display = "none";

    event.target.parentElement.style.background = "#e9e9e5";

  }

}, true);


/* =========================================
   10. CURRENT YEAR
========================================= */

document.querySelectorAll(".footer > span").forEach(element => {

  element.textContent =
    `DESIGNED WITH INTENTION. © ${new Date().getFullYear()}`;

});


/* =========================================
   END OF EXPERIENCE
========================================= */

