const mongoose = require("mongoose");

async function connectDatabase(uri, dbName) {
  if (!uri || typeof uri !== "string" || !uri.trim()) {
    throw new Error("MONGODB_URI is not configured in environment.");
  }

  mongoose.set("strictQuery", true);

  await mongoose.connect(uri.trim(), {
    dbName: dbName && dbName.trim() ? dbName.trim() : "pankaj_kumar_financial"
  });

  return mongoose.connection;
}

module.exports = { connectDatabase };