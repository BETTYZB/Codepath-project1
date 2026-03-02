// views/spots.js
const layout = require("./layout");

module.exports = function spotsPage(spots) {
  const cards = spots
    .map(
      (s) => `
      <article class="card">
        <img src="${s.image}" alt="${s.name}" loading="lazy" />
        <div class="card-body">
          <h3>${s.name}</h3>
          <p class="muted"><strong>Location:</strong> ${s.location}</p>
          <p class="muted"><strong>Noise:</strong> ${s.noiseLevel}</p>
          <p class="clamp">${s.description}</p>
          <a class="read-more" href="/spots/${s.slug}">Read more →</a>
        </div>
      </article>
    `
    )
    .join("");

  return layout({
    title: "All Study Spots",
    content: `
      <main class="container page">
        <header class="page-header">
          <h1>All Study Spots</h1>
          <p class="muted">Click any spot to view the full details.</p>
          <nav class="top-nav">
            <a href="/">← Home</a>
          </nav>
        </header>

        <section class="grid">
          ${cards}
        </section>
      </main>
    `,
  });
};