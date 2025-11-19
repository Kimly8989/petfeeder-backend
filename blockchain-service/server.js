import express from "express";
import cors from "cors";
import blockchainRoutes from "./routes/blockchain.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/blockchain", blockchainRoutes);

const PORT = 4003;
app.listen(PORT, () => {
    console.log(`Blockchain Service running on port ${PORT}`);
});
