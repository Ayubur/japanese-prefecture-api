// src/server.js
const express = require("express");
const cors = require("cors");
const { loadData } = require("./loader");
const routes = require("./routes");

const app = express();
const PORT = 3000;

// Load all JSON into memory
loadData();

// Routes
app.use(cors());
app.use(express.json());
app.use("/api", routes);

// Global error handler
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;

  res.status(status).json({
    error: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
