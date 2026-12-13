require("dotenv").config({ path: "../../.env" });
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { connectDatabase } = require("./db/connect");
const healthRouter = require("./routes/health");
const publicRouter = require("./routes/public");
const adminAuthRouter = require("./routes/adminAuth");
const adminCmsRouter = require("./routes/adminCms");
const adminWorkflowsRouter = require("./routes/adminWorkflows");
const assistantRouter = require("./routes/assistant");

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
app.use(cookieParser());

app.use("/api", healthRouter);
app.use("/api", publicRouter);
app.use("/api", assistantRouter);
app.use("/api/admin", adminAuthRouter);
app.use("/api/admin", adminCmsRouter);
app.use("/api/admin", adminWorkflowsRouter);

app.use((err, _req, res, _next) => {
  console.error("Unhandled API error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

if (require.main === module) {
  if (process.env.MONGODB_URI && process.env.MONGODB_URI.trim()) {
    connectDatabase(process.env.MONGODB_URI, process.env.MONGODB_DB_NAME)
      .then(() => {
        console.log("Connected to MongoDB Atlas");
      })
      .catch((err) => {
        console.error("MongoDB connection error:", err.message);
      });
  } else {
    console.log("MONGODB_URI not set yet; API running without database connection.");
  }

  app.listen(port, () => {
    console.log(`API server running on http://localhost:${port}`);
  });
}

module.exports = app;