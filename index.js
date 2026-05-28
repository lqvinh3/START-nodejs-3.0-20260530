const express = require("express");
const router = express.Router();
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");
const dt = require("./server/dt_server.js");
const SettingApp = require("./server/setting.js");

const app = express();
const PORT = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({ status: "OK11", message: "HI" });
});

const chatRouter = require("./server/chat.js");
app.use("/chat-tu-van", chatRouter());

app.use(cors(SettingApp.corsOptions()));

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

module.exports = app;
