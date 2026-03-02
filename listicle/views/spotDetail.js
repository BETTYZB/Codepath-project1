// views/spotDetail.js
const layout = require("./layout");

module.exports = function spotDetailPage(spot) {
  const allFields = Object.entries(spot)
    .map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`)
    .join("");

  return layout({
    title: spot.name,
    content: `
      <main class="container page">
        <nav class="top-nav">
          <a href="/spots">← Back to all spots</a>
        </nav>

        <article class="detail">
          <img class="detail-img" src="${spot.image}" alt="${spot.name}" />
          <div class="detail-body">
            <h1>${spot.name}</h1>
            <p class="muted"><strong>Location:</strong> ${spot.location}</p>
            <p class="muted"><strong>Noise level:</strong> ${spot.noiseLevel}</p>
            <p class="muted"><strong>Best time:</strong> ${spot.bestTime}</p>

            <p class="detail-desc">${spot.description}</p>

            <h3>All Fields (Required)</h3>
            <ul>
              ${allFields}
            </ul>
          </div>
        </article>
      </main>
    `,
  });
};