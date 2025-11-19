// C:\petfeeder-backend\routes\auth.js
import express from "express";
import db from "../db.js";            // ensure imported
import { register, login, getUserById } from "../controllers/authController.js";

const router = express.Router();


router.post("/register", register); // register handles hashing and insert
router.post("/login", login);
router.get("/user/:id", getUserById); // ✅ new route

export default router;

