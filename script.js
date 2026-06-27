const username = "LexAkiren";
const excludedRepos = ["github-portfolio"];

const projectsContainer = document.getElementById("projects");
const searchInput = document.getElementById("searchInput");
const languageFilter = document.getElementById("languageFilter");

let allRepos = [];

fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`)
  .then(response => response.json())
  .then(repos => {
    allRepos = repos
      .filter(repo => !repo.fork && !excludedRepos.includes(repo.name));

    addLanguages(allRepos);
    showRepos(allRepos);
  });

function addLanguages(repos) {
  const languages = [...new Set(repos.map(repo => repo.language).filter(Boolean))];

  languages.forEach(language => {
    const option = document.createElement("option");
    option.value = language;
    option.textContent = language;
    languageFilter.appendChild(option);
  });
}

function showRepos(repos) {
  projectsContainer.innerHTML = "";

  repos.forEach(repo => {
    const updatedDate = new Date(repo.updated_at).toLocaleDateString();

    projectsContainer.innerHTML += `
      <div class="project-card">
        <div class="card-top">
          <div class="repo-icon">
            <svg viewBox="0 0 24 24">
              <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h4l2 2h7A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z"/>
            </svg>
          </div>
          <span class="language">${repo.language || "Unknown"}</span>
        </div>

        <h2>${repo.name}</h2>
        <p class="description">${repo.description || "No description available."}</p>

        <div class="stats">
          <span>Stars: ${repo.stargazers_count}</span>
          <span>Forks: ${repo.forks_count}</span>
          <span>Updated: ${updatedDate}</span>
        </div>

        <a href="${repo.html_url}" target="_blank" class="repo-link">
          View Repository →
        </a>
      </div>
    `;
  });
}

function filterRepos() {
  const searchText = searchInput.value.toLowerCase();
  const selectedLanguage = languageFilter.value;

  const filteredRepos = allRepos.filter(repo => {
    const matchesSearch =
      repo.name.toLowerCase().includes(searchText) ||
      (repo.description || "").toLowerCase().includes(searchText);

    const matchesLanguage =
      selectedLanguage === "all" || repo.language === selectedLanguage;

    return matchesSearch && matchesLanguage;
  });

  showRepos(filteredRepos);
}

searchInput.addEventListener("input", filterRepos);
languageFilter.addEventListener("change", filterRepos);