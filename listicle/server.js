const express = require("express");
const spots = require("./data/spots");

const homePage = require("./views/home");
const spotDetailPage = require("./views/spotDetail");
const notFoundPage = require("./views/notfound");

const app = express();
const PORT = 3000;

app.use(express.static("public"));

// Single scrolling homepage
app.get("/", (req, res) => {
  res.send(homePage(spots));
});

// Detail page
app.get("/spots/:slug", (req, res) => {
  const { slug } = req.params;
  const spot = spots.find(s => s.slug === slug);

  if (!spot) {
    return res.status(404).send(notFoundPage());
  }

  res.send(spotDetailPage(spot));
});

// Catch-all 404
app.use((req, res) => {
  res.status(404).send(notFoundPage());
});

app.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});