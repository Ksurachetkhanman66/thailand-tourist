import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import places from "./routes/places.js";
import { pool } from "./db.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("tiny"));

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true });
  } catch {
    res.status(500).json({ ok: false });
  }
});

app.use("/places", places);

// 404
app.use((_req, res) => res.status(404).json({ error: "Route not found" }));

app.listen(PORT, () => {
  console.log(`Thailand Tourist API running at http://localhost:${PORT}`);
});
