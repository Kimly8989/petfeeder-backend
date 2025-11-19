import db from "../../db.js";

export const getFeeders = (req, res) => {
  db.query("SELECT * FROM feeders", (err, result) => {
    if (err) return res.status(500).json({ message: err });
    res.json(result);
  });
};

export const addFeeder = (req, res) => {
  const { name, status, last_feed_time } = req.body;

  db.query(
    "INSERT INTO feeders (name, status, last_feed_time) VALUES (?, ?, ?)",
    [name, status, last_feed_time],
    (err) => {
      if (err) return res.status(500).json({ message: err });
      res.json({ message: "Feeder added successfully" });
    }
  );
};

export const updateFeederStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.query("UPDATE feeders SET status = ? WHERE id = ?", [status, id], (err) => {
    if (err) return res.status(500).json({ message: err });
    res.json({ message: "Feeder status updated" });
  });
};
