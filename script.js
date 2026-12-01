// Project gallery: these are project names transcribed from your folder screenshot.
// Update any spelling that differs from the original folder name.
// Descriptions summarize your involvement in testing and modifications;
// edit them if you want to add more project-specific details.
const projects = [
  {
    name: "1scripts",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "4dfun",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Adventure Golf & Raceway",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "African Safari Wildlife Park",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Alangarren",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Always Cedar Point",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Angel Lagoon",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Archangel Ohio",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Aspire",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Aspire Prod DB",
    category: "QA & Testing",
    description: "Application testing and verification of modifications.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Basses Farms",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Beech Bend",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Blooms & Berries",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Bronc Bash",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Calibunga",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Cen4ard",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Cherry Crest Farm",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Cimsapp",
    category: "QA & Testing",
    description: "Application testing, troubleshooting, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Cims Tire Registration",
    category: "QA & Testing",
    description: "Application testing, troubleshooting, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "CTS Financial Group",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Davis Farmland",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Edwards Entertainment",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Elite Ceiling Systems",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Epic Waters Group",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Galaxy Event Center",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Gatorland",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Go Karts Plus",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Gritts Farm",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Heaven Hill Farm",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Houston Aquarium TX",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Ice Centre",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "International Animal Exchange",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Island Bike and Golf Cart Rental",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Kalyumet",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Kalyumet Forest Fun",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "L3DFX",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Maris Farms",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Memphis Kiddie Park",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Merrymead",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Myles of Mayhem",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "OBX Scape Rooms",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "PDF to Text",
    category: "QA & Testing",
    description: "Application testing, troubleshooting, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Perrys Cave",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Piney Park",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Polyblast",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "PPWOHO",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Rigby's Water World",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Rubber and Plastics Equipment",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "SkyPark at Santa's Village",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "South Haven Jellystone",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "SV Snow Removal",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Valas Pumpkin Patch",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Wahooz Fun Zone",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Warm Belly Farms",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  },
  {
    name: "Zoom Flume",
    category: "WordPress",
    description: "Website testing, modifications, and verification of updates.",
    technologies: "Website Testing · Modifications · Maintenance"
  }
];

const grid = document.getElementById("projectsGrid");
const searchInput = document.getElementById("projectSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
let activeFilter = "All";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function renderProjects() {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = projects.filter(project => {
    const matchesFilter = activeFilter === "All" || project.category === activeFilter;
    const searchable = `${project.name} ${project.category} ${project.description} ${project.technologies}`.toLowerCase();
    return matchesFilter && searchable.includes(query);
  });

  if (!filtered.length) {
    grid.innerHTML = '<p class="empty-state">No projects match your search.</p>';
    return;
  }

  grid.innerHTML = filtered.map(project => `
    <article class="project-card">
      <div class="project-top">
        <div class="project-symbol">▧</div>
        <span class="project-category">${escapeHTML(project.category)}</span>
      </div>
      <h3>${escapeHTML(project.name)}</h3>
      <p>${escapeHTML(project.description)}</p>
      <div class="project-tech">${escapeHTML(project.technologies)}</div>
    </article>
  `).join("");
}

searchInput.addEventListener("input", renderProjects);
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProjects();
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
