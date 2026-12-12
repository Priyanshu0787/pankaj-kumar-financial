require("dotenv").config({ path: "../../.env" });
const express = require("express");
const cors = require("cors");
const healthRouter = require("./routes/health");

const app = express();
const port = Number(process.env.API_PORT) || 4000;
const webUrl = process.env.WEB_URL || "http://localhost:5173";

app.use(
  cors({
    origin: webUrl,
    credentials: true
  })
);
app.use(express.json({ limit: "1mb" }));

app.use("/api", healthRouter);

app.use((err, _req, res, _next) => {
  console.error("Unhandled API error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`API server running on http://localhost:${port}`);
  });
}

module.exports = app;
