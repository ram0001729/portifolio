console.log("JS loaded");
 /* =========================
   CREATE GRID CELLS
========================= */
 const grid = document.querySelector(".cell-grid");

function buildGrid() {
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
}

buildGrid();
window.addEventListener("resize", buildGrid);


/* =========================
   CURSOR PROXIMITY GLOW
========================= */
document.addEventListener("mousemove", (e) => {
      const cells = document.querySelectorAll(".cell");
  cells.forEach(cell => {
    const rect = cell.getBoundingClientRect();

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = cx - e.clientX;
    const dy = cy - e.clientY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Radius controls glow spread
    if (distance < 110) {
      cell.classList.add("active");
    } else {
      cell.classList.remove("active");
    }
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
    });
  });

  function closeContact() {
    contactSheet.classList.remove("active");
  }

  closeBtn.addEventListener("click", closeContact);

  contactSheet.addEventListener("click", e => {
    if (e.target === contactSheet) closeContact();
  });

} else {
  console.error("Contact modal elements not found");
}
