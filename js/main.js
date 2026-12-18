// Portfolio interactions and project rendering
const EMAIL = "vaishnavibhimireddy15@gmail.com";

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

function createProjectCard(project, index) {
  const card = document.createElement("article");
  card.className = "project-card reveal";

  const top = document.createElement("div");
  top.className = "project-top";

  const symbol = document.createElement("span");
  symbol.className = "project-symbol";
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = ["⌘", "◈", "✳", "⌁"][index % 4];

  const status = document.createElement("span");
  status.className = "project-status";
  status.textContent = project.status || "Project";

  const title = document.createElement("h3");
  title.textContent = project.title || "Untitled project";

  const description = document.createElement("p");
  description.textContent = project.description || "";

  top.append(symbol, status);
  card.append(top, title, description);

  if (project.role) {
    const role = document.createElement("p");
    role.className = "project-role";
    role.textContent = `Contribution: ${project.role}`;
    card.append(role);
  }
  return card;
}

async function loadProjects() {
  const container = document.getElementById("projects-container");
  if (!container) return;

  try {
    const response = await fetch("./data/projects.json");
    if (!response.ok) throw new Error("Projects data could not be loaded.");
    const data = await response.json();
    const projects = Array.isArray(data.projects) ? data.projects : [];
    container.replaceChildren();

    if (!projects.length) {
      container.textContent = "Projects will be added here soon.";
      return;
    }
    projects.forEach((project, index) => container.append(createProjectCard(project, index)));
    observeReveals();
  } catch (error) {
    console.error(error);
    container.textContent = "Projects are temporarily unavailable. Please try again later.";
  }
}

function observeReveals() {
  const elements = document.querySelectorAll(".section-heading, .about-lead, .about-detail, .skill-card, .timeline-item, .cert-item, .achievement-panel, .project-card");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  loadProjects();
  observeReveals();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
