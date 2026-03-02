// views/home.js
const layout = require("./layout");

function stars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

module.exports = function homePage(spots) {
  const cards = spots.map(s => `
    <article class="card cool-card">
      <div class="card-media">
        <img src="${s.image}" alt="${s.name}" loading="lazy" />
        <div class="card-overlay"></div>

        <a role="button" class="hover-btn" href="/spots/${s.slug}">
          Read more →
        </a>
      </div>

      <div class="card-body cool-body">
        <h3 class="card-title">${s.name}</h3>
        <p class="card-location">${s.location}</p>
        <div class="stars">${stars(s.rating)}</div>
      </div>
    </article>
  `).join("");

  return layout({
    title: "Campus Study Spots",
    content: `
      <!-- SECTION 1: HERO (full screen) -->
      <section class="hero">
        <div class="hero-overlay"></div>

        <div class="container hero-content">
          <div class="hero-box">
            <h1>Campus Study Spots</h1>
            <p>Find the best places to focus, grind, and get work done.</p>
            <a role="button" class="contrast" href="#spots">Explore Spots ↓</a>
          </div>
        </div>
      </section>

      <!-- SECTION 2: CARDS (shows after scroll) -->
      <section class="spots-section" id="spots">
        <main class="container page">
          <header class="page-header">
            <h2>All Study Spots</h2>
            <p class="muted">Hover a card to reveal “Read more”.</p>
          </header>

          <div class="grid">
            ${cards}
          </div>
        </main>
      </section>
    `
  });
};