import express from "express";
import feederRoutes from "./routes/feeder.js";
import feedRoutes from "./routes/feedRoutes.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/feeder", feederRoutes);
app.use("/feed", feedRoutes);

const PORT = 4002;
app.listen(PORT, () => {
    console.log(`Feeder Service running on port ${PORT}`);
});
