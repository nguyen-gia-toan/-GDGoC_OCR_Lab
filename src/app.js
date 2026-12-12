const express = require("express");
const { PORT } = require("./config/env");
const { ocrRoute } = require("./routes/ocrRoute");
const { errorHandler } = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/", ocrRoute);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`OCR Lab API running on http://localhost:${PORT}`);
  });
}

module.exports = { app };
