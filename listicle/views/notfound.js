// views/notFound.js
const layout = require("./layout");

module.exports = function notFoundPage() {
  return layout({
    title: "404 - Not Found",
    content: `
      <main class="container page">
        <h1>404</h1>
        <p class="muted">That page doesn’t exist.</p>
        <a role="button" href="/">Go Home</a>
      </main>
    `,
  });
};