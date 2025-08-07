// Load projects on page load
window.onload = function () {
  loadProjects();
};

// Open popup form
function openForm() {
  document.getElementById("projectForm").style.display = "flex";
}

// Close popup form
function closeForm() {
  document.getElementById("projectForm").style.display = "none";
}

// Add project to page and localStorage
function addProject(event) {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const link = document.getElementById("link").value.trim();

  if (!title || !description || !link) return;

  const newProject = { title, description, link };
  const projects = getProjects();
  projects.push(newProject);
  saveProjects(projects);
  displayProject(newProject);

  // Reset and close form
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("link").value = "";
  closeForm();
}

// Get all projects from localStorage
function getProjects() {
  return JSON.parse(localStorage.getItem("myProjects")) || [];
}

// Save all projects to localStorage
function saveProjects(projects) {
  localStorage.setItem("myProjects", JSON.stringify(projects));
}

// Display a single project card
function displayProject(project, index = null) {
  const grid = document.getElementById("projectGrid");

  const card = document.createElement("div");
  card.className = "project-card";

  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <a href="${project.link}" target="_blank" class="project-link">View Project</a>
    <button class="delete-btn" onclick="deleteProject(this, '${project.title}')">Delete</button>
  `;

  grid.appendChild(card);
}

// Load and display all saved projects
function loadProjects() {
  const projects = getProjects();
  projects.forEach(displayProject);
}

// Delete a project (from page and storage)
function deleteProject(button, titleToDelete) {
  button.parentElement.remove();

  let projects = getProjects();
  projects = projects.filter(p => p.title !== titleToDelete);
  saveProjects(projects);
}
