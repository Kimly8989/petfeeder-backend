import blockchain from "../services/blockchainService.js";

export const storeFeedLog = (req, res) => {
    const { userId, action } = req.body;

    if (!userId || !action) {
        return res.status(400).json({ message: "Missing userId or action" });
    }

    const block = blockchain.addBlock({ userId, action });

    res.json({
        message: "Block added successfully!",
        block
    });
};

export const getBlockchain = (req, res) => {
    res.json(blockchain.getAllBlocks());
};
