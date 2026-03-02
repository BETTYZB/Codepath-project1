// views/layout.js
module.exports = function layout({ title, content }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>

  <!-- PicoCSS (required) -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css">

  <!-- Your custom CSS -->
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  ${content}
</body>
</html>`;
};