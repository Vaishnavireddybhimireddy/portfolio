document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const projectContainer = document.getElementById("projects-container");
  fetch("data/projects.json")
    .then(response => {
      if (!response.ok) throw new Error("Could not load project data");
      return response.json();
    })
    .then(data => {
      projectContainer.innerHTML = "";
      data.projects.forEach((project, index) => {
        const card = document.createElement("article");
        card.className = "project-card reveal";
        const statusClass = project.status.toLowerCase() === "completed"
          ? "status-completed" : "status-ongoing";
        card.innerHTML = `
          <div class="project-top">
            <span class="project-number">PROJECT 0${index + 1}</span>
            <span class="project-status ${statusClass}">${project.status}</span>
          </div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-footer">
            <span>${project.category || "Project"}</span>
            <span class="project-links">
              ${project.github ? `<a href="${project.github}" target="_blank" rel="noreferrer">GitHub ↗</a>` : ""}
              ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noreferrer">Live demo ↗</a>` : ""}
            </span>
          </div>
        `;
        projectContainer.appendChild(card);
      });
      observeReveals();
    })
    .catch(() => {
      projectContainer.innerHTML = '<p class="loading">Projects could not be loaded. Please refresh the page or check data/projects.json.</p>';
    });

  function observeReveals() {
    const elements = document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach(element => observer.observe(element));
  }
  observeReveals();
});
