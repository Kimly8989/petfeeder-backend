import express from "express";
import db from "../../db.js";

import {
  getFeeders,
  addFeeder,
  updateFeederStatus,
} from "../controllers/feederController.js";

const router = express.Router();

// ✅ Add new feed record
router.post("/", async (req, res) => {
  const { status } = req.body;
  try {
    await db.promise().query(
      "INSERT INTO feeders (status, timestamp) VALUES (?, NOW())",
      [status]
    );
    res.json({ message: "Feeding recorded ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
});

// ✅ Get feed history
router.get("/history", async (req, res) => {
  try {
    const [rows] = await db.promise().query(
      "SELECT * FROM feeders ORDER BY timestamp DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching history" });
  }
});

router.get("/", getFeeders);
router.post("/", addFeeder);
router.put("/:id", updateFeederStatus);

export default router;



