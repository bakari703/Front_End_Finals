const grid = document.querySelector("[data-destination-grid]");
const statusMessage = document.querySelector("[data-status]");
const searchInput = document.querySelector("[data-search]");
const typeFilter = document.querySelector("[data-filter]");

let destinations = [];

function showDestinations(list) {
  if (!list.length) {
    grid.innerHTML = '<p class="empty-message">No destinations match your search.</p>';
    return;
  }

  grid.innerHTML = list.map((place) => `
    <article class="destination-card">
      <img src="${place.image}" alt="${place.name}" />
      <div class="destination-info">
        <div class="card-meta"><span>${place.type}</span><span>Best: ${place.bestTime}</span></div>
        <h2>${place.name}</h2>
        <p>${place.description}</p>
      </div>
    </article>
  `).join("");
}

function filterDestinations() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedType = typeFilter.value;

  const filtered = destinations.filter((place) => {
    const matchesName = place.name.toLowerCase().includes(searchText);
    const matchesType = selectedType === "all" || place.type === selectedType;
    return matchesName && matchesType;
  });

  showDestinations(filtered);
}

async function loadDestinations() {
  try {
    const response = await fetch("data/data.json");
    if (!response.ok) throw new Error("Could not load destination data.");

    destinations = await response.json();
    const types = [...new Set(destinations.map((place) => place.type))];
    types.forEach((type) => typeFilter.add(new Option(type, type)));
    showDestinations(destinations);
    statusMessage.hidden = true;
  } catch (error) {
    statusMessage.textContent = "Destinations could not load. Please open the project with a local server.";
    console.error(error);
  }
}

searchInput.addEventListener("input", filterDestinations);
typeFilter.addEventListener("change", filterDestinations);
loadDestinations();
