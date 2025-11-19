import express from "express";
import db from "../../db.js";

const router = express.Router();

// POST /api/feed
router.post("/", async (req, res) => {
  try {
    const { status } = req.body;
    const timestamp = Date.now();

    await db.query("INSERT INTO feed_history (timestamp, status) VALUES (?, ?)", [
      timestamp,
      status || "Feeding started",
    ]);

    res.status(201).json({ message: "Feed event recorded", timestamp });
  } catch (err) {
    console.error("Feed error:", err);
    res.status(500).json({ message: "Failed to record feed event" });
  }
});

// (optional) GET /api/feed/history
router.get("/history", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM feed_history ORDER BY id DESC");
    res.status(200).json(rows);
  } catch (err) {
    console.error("History error:", err);
    res.status(500).json({ message: "Failed to load feed history" });
  }
});

export default router;
