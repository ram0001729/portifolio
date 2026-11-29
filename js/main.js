console.log("JS loaded");
 /* =========================
   CREATE GRID CELLS
========================= */
const grid = document.querySelector(".cell-grid");
let cells = [];
let pointerX = 0;
let pointerY = 0;
let glowFrameQueued = false;

function buildGrid() {
  if (!grid) return;

  grid.innerHTML = "";

  const CELL_SIZE = 64;
  const GAP = 6;

  const width = Math.max(
    document.documentElement.scrollWidth,
    window.innerWidth
  );

  const height = Math.max(
    document.documentElement.scrollHeight,
    window.innerHeight
  );

  const cols = Math.ceil(width / (CELL_SIZE + GAP));
  const rows = Math.ceil(height / (CELL_SIZE + GAP));
  const total = cols * rows;

  for (let i = 0; i < total; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    grid.appendChild(cell);
  }

  cells = Array.from(grid.querySelectorAll(".cell"));
}

buildGrid();
window.addEventListener("resize", buildGrid);


/* =========================
   CURSOR PROXIMITY GLOW
========================= */
document.addEventListener("mousemove", (e) => {
  pointerX = e.clientX;
  pointerY = e.clientY;

  if (glowFrameQueued) return;
  glowFrameQueued = true;

  requestAnimationFrame(() => {
  cells.forEach(cell => {
    const rect = cell.getBoundingClientRect();

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = cx - pointerX;
    const dy = cy - pointerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Radius controls glow spread
    if (distance < 110) {
      cell.classList.add("active");
    } else {
      cell.classList.remove("active");
    }
  });

  glowFrameQueued = false;
  });
});
// contact form
const contactButtons = document.querySelectorAll(".open-contact");
const contactSheet = document.getElementById("contact-sheet");
const closeBtn = document.querySelector(".close-btn");

if (contactButtons.length && contactSheet && closeBtn) {

  contactButtons.forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      contactSheet.classList.add("active");
      document.body.style.overflow = "hidden";
      setActiveNav("contact");
    });
  });

  function closeContact() {
    contactSheet.classList.remove("active");
    document.body.style.overflow = "";
    updateActiveSection();
  }

  closeBtn.addEventListener("click", closeContact);

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeContact();
  });

} else {
  console.error("Contact modal elements not found");
}

const navLinks = document.querySelectorAll(".nav-links a");

function setActiveNav(sectionName) {
  navLinks.forEach((link) => {
    const linkText = link.textContent.trim().toLowerCase();
    const isActive =
      (sectionName === "work" && linkText === "work") ||
      (sectionName === "skills" && linkText === "skills") ||
      (sectionName === "experience" && linkText === "experience") ||
      (sectionName === "contact" && linkText === "contact");

    link.classList.toggle("active", isActive);
  });
}

function updateActiveSection() {
  if (contactSheet && contactSheet.classList.contains("active")) {
    setActiveNav("contact");
    return;
  }

  const scrollPosition = window.scrollY + 180;
  const sectionMap = [
    { name: "skills", element: document.getElementById("skills") },
    { name: "work", element: document.getElementById("projects") },
    { name: "experience", element: document.getElementById("experience") },
  ];

  let activeSection = "";
  sectionMap.forEach(({ name, element }) => {
    if (element && element.offsetTop <= scrollPosition) {
      activeSection = name;
    }
  });

  setActiveNav(activeSection);
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const linkText = link.textContent.trim().toLowerCase();
    if (linkText === "work") setActiveNav("work");
    if (linkText === "skills") setActiveNav("skills");
    if (linkText === "experience") setActiveNav("experience");
  });
});

window.addEventListener("scroll", updateActiveSection, { passive: true });
window.addEventListener("resize", updateActiveSection);
updateActiveSection();

// certifications accordion
document.querySelectorAll(".cert-header").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".cert-item");
    if (!item) return;
    item.classList.toggle("active");
  });
});

// theme toggle with persistence
const themeToggle = document.querySelector(".icon-btn");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
}

if (themeToggle) {
  themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "☼";

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    themeToggle.textContent = isLight ? "☾" : "☼";
  });
}
