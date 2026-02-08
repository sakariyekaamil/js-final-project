const searchInput = document.getElementById("search");
const result = document.getElementById("result");

let countries = [];

async function loadCountries() {
  try {
    const res = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,area,currencies,languages",
    );
    countries = await res.json();

    const saved = localStorage.getItem("lastCountry");
    if (saved) {
      searchInput.value = saved;
      searchCountry();
    }
  } catch (e) {
    result.innerHTML = `<p class="text-red-500">API Error </p>`;
  }
}

function searchCountry() {
  const value = searchInput.value.trim().toLowerCase();
  if (!value) return;

  const c = countries.find((country) =>
    country.name.common.toLowerCase().includes(value),
  );

  if (!c) {
    result.innerHTML = `<p class="text-red-500">Country not found</p>`;
    return;
  }

  localStorage.setItem("lastCountry", c.name.common);

  const currencies = c.currencies
    ? Object.values(c.currencies)
        .map((x) => x.name)
        .join(", ")
    : "N/A";

  const languages = c.languages ? Object.values(c.languages).join(", ") : "N/A";

  result.innerHTML = `
    <div class="bg-white p-6 rounded-xl shadow">
      <img src="${c.flags.png}" class="w-40 mx-auto mb-4 rounded">

      <h2 class="text-2xl font-bold text-center mb-4">
        ${c.name.common}
      </h2>

      <ul class="space-y-2 text-sm">
        <li><b> Capital:</b> ${c.capital?.[0] || "N/A"}</li>
        <li><b> Population:</b> ${c.population.toLocaleString()}</li>
        <li><b> Area:</b> ${c.area.toLocaleString()} km²</li>
        <li><b> Currency:</b> ${currencies}</li>
        <li><b>🗣Language:</b> ${languages}</li>
      </ul>
    </div>
  `;
}

function clearAll() {
  searchInput.value = "";
  result.innerHTML = "";
  localStorage.removeItem("lastCountry");
}

document.getElementById("searchBtn").onclick = searchCountry;
document.getElementById("clearBtn").onclick = clearAll;

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchCountry();
});

loadCountries();
