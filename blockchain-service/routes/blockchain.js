import express from "express";
import { storeFeedLog, getBlockchain } from "../controllers/blockchainController.js";

const router = express.Router();

// POST /blockchain/add
router.post("/add", storeFeedLog);

// GET /blockchain/all
router.get("/all", getBlockchain);

export default router;
