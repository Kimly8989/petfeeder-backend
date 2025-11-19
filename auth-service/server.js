import express from "express";
import authRoutes from "./routes/auth.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Auth routes
app.use("/auth", authRoutes);

const PORT = 4001;
app.listen(PORT, () => {
    console.log(`Auth Service running on port ${PORT}`);
});
