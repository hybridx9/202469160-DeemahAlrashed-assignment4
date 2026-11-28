// Manage the website theme
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

// Apply the selected theme
function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
}

// Restore the saved theme or use the system preference
if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme === "dark");
} else {
    applyTheme(prefersDark);
}

// Switch themes and save the preference
themeToggle.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark-mode");

    applyTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Display a greeting based on the current time
const greeting = document.getElementById("greeting");
const hour = new Date().getHours(); // Get the current hour

// Change greeting based on time
if (hour < 12) {
    greeting.textContent = "Good morning!";
} else if (hour < 18) {
    greeting.textContent = "Good afternoon!";
} else {
    greeting.textContent = "Good evening!";
}

// Show or hide additional information
const toggleButton = document.getElementById("toggle-info");
const moreInfo = document.getElementById("more-info");

toggleButton.addEventListener("click", function () {
    if (moreInfo.hidden) {
        moreInfo.hidden = false;
        toggleButton.setAttribute("aria-expanded", "true");
        toggleButton.textContent = "Show Less";
    } else {
        moreInfo.hidden = true;
        toggleButton.setAttribute("aria-expanded", "false");
        toggleButton.textContent = "Show More";
    }
});

// Validate the contact form and display feedback
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.className = "error";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.className = "error";
    } else {
        formMessage.textContent = "Your message has been validated successfully!";
        formMessage.className = "success";
        contactForm.reset();
    }
});

// Fetch public repositories from GitHub
const repoList = document.getElementById("repo-list");
const repoMessage = document.getElementById("repo-message");

const repoFilter = document.getElementById("repo-filter");
const repoSort = document.getElementById("repo-sort");
const repoSearch = document.getElementById("repo-search");
const repoRetry = document.getElementById("repo-retry");
let repositories = [];

// Restore saved filter and sort preferences
repoFilter.value = localStorage.getItem("repoFilter") || "all";
repoSort.value = localStorage.getItem("repoSort") || "az";

// Filter and sort repositories before displaying them
function displayRepositories() {
    const selectedFilter = repoFilter.value;
    const selectedSort = repoSort.value;
    const searchTerm = repoSearch.value.trim().toLowerCase();

    let displayedRepos = repositories.filter(function (repo) {
        if (selectedFilter === "all") {
            return true;
        } else if (selectedFilter === "JavaScript") {
            return repo.language === "JavaScript";
        } else {
            return repo.language !== "JavaScript";
        }
    });

    // Search repositories by name
    displayedRepos = displayedRepos.filter(function (repo) {
        return repo.name.toLowerCase().includes(searchTerm);
    });

    displayedRepos.sort(function (a, b) {
        if (selectedSort === "az") {
            return a.name.localeCompare(b.name);
        } else {
            return b.name.localeCompare(a.name);
        }
    });

    repoList.innerHTML = "";

    displayedRepos.forEach(function (repo) {
        const repoItem = document.createElement("div");

        const repoLink = document.createElement("a");
        repoLink.href = repo.html_url;
        repoLink.textContent = repo.name;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";

        repoItem.appendChild(repoLink);
        repoList.appendChild(repoItem);
    });

    if (displayedRepos.length === 0) {
        repoMessage.textContent = "No repositories match your search or filter.";
    } else {
        repoMessage.textContent = "";
    }
}

async function loadRepositories() {
    repoMessage.textContent = "Loading repositories...";
    repoList.innerHTML = "";
    repoRetry.hidden = true;

    // Disable controls until repositories are loaded
    repoSearch.disabled = true;
    repoFilter.disabled = true;
    repoSort.disabled = true;

    try {
        const response = await fetch("https://api.github.com/users/hybridx9/repos");

        if (!response.ok) {
            throw new Error("Failed to fetch repositories");
        }

        repositories = await response.json();

        repoSearch.disabled = false;
        repoFilter.disabled = false;
        repoSort.disabled = false;

        displayRepositories();
    } catch (error) {
        repoMessage.textContent = "Unable to load repositories. Please try again.";
        repoRetry.hidden = false;
    }
}

loadRepositories();

// To save preferences when the visitor changes a dropdown
repoFilter.addEventListener("change", function () {
    localStorage.setItem("repoFilter", repoFilter.value);
    displayRepositories();
});

repoSort.addEventListener("change", function () {
    localStorage.setItem("repoSort", repoSort.value);
    displayRepositories();
});

// Update the repository list when the visitor types
repoSearch.addEventListener("input", function () {
    displayRepositories();
});

// Retry loading repositories after a failed request
repoRetry.addEventListener("click", function () {
    loadRepositories();
});