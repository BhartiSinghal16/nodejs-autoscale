const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || "development"
  });
});

app.get("/api/items", (req, res) => {
  res.json({
    items: [
      { id: 1, name: "Item One" },
      { id: 2, name: "Item Two" },
      { id: 3, name: "Item Three" }
    ]
  });
});

app.get("/api/stress", (req, res) => {
  const start = Date.now();
  while (Date.now() - start < 5000) {
    Math.sqrt(Math.random() * 999999);
  }
  res.json({ message: "Stress test complete" });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

module.exports = app;