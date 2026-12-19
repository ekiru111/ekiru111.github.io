// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the sidebar link for the section currently on screen
const links = document.querySelectorAll(".menu a");
const sections = [...links].map(a => document.querySelector(a.getAttribute("href")));

function updateActive() {
  const y = window.scrollY + window.innerHeight * 0.3;
  let current = sections[0];
  for (const s of sections) if (s.offsetTop <= y) current = s;
  // At the very bottom, mark the last section
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1];
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current.id));
}
window.addEventListener("scroll", updateActive, { passive: true });
updateActive();

// Click the sidebar photo to see it large
const photo = document.getElementById("avatar-photo");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("lightbox-close");

function openPhoto() {
  if (!photo || !photo.isConnected) return; // no photo uploaded yet
  lightboxImg.src = photo.dataset.large || photo.src;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  closeBtn.focus();
}
function closePhoto() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (photo && photo.isConnected) photo.focus();
}
if (photo) {
  photo.addEventListener("click", openPhoto);
  photo.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPhoto(); } });
}
closeBtn.addEventListener("click", closePhoto);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closePhoto(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !lightbox.hidden) closePhoto(); });

// Gentle fade-in of cards as they scroll into view
const items = document.querySelectorAll(".kpi, .service, .pc, .job, .edu-card, .cert, .skill-group, .contact");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  items.forEach(el => { el.classList.add("reveal"); io.observe(el); });
}
