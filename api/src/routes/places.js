import { Router } from "express";
import { pool } from "../db.js";
import { placeSchema } from "../validation.js";

const router = Router();

// List + filter + paginate + sort
router.get("/", async (req, res) => {
  const {
    q = "",
    province,
    region,
    type,
    minRating,
    sort = "rating_desc", // rating_desc | rating_asc | created_desc | created_asc
    page = "1",
    limit = "20",
  } = req.query;

  const p = Math.max(1, parseInt(page, 10));
  const l = Math.max(1, Math.min(100, parseInt(limit, 10)));
  const offset = (p - 1) * l;

  const cond = [];
  const params = {};

  if (q) {
    cond.push("(name LIKE :kw OR province LIKE :kw OR description LIKE :kw)");
    params.kw = `%${q}%`;
  }
  if (province) {
    cond.push("province = :province");
    params.province = province;
  }
  if (region) {
    cond.push("region = :region");
    params.region = region;
  }
  if (type) {
    cond.push("type = :type");
    params.type = type;
  }
  if (minRating) {
    cond.push("rating >= :minRating");
    params.minRating = Number(minRating);
  }

  const where = cond.length ? `WHERE ${cond.join(" AND ")}` : "";
  const orderMap = {
    rating_desc: "rating DESC, id DESC",
    rating_asc: "rating ASC, id DESC",
    created_desc: "createdAt DESC",
    created_asc: "createdAt ASC",
  };
  const orderBy = orderMap[sort] || orderMap.rating_desc;

  const [[{ c: total }]] = await pool.query(
    `SELECT COUNT(*) AS c FROM places ${where}`,
    params
  );

  const [rows] = await pool.query(
    `SELECT * FROM places ${where} ORDER BY ${orderBy} LIMIT :limit OFFSET :offset`,
    { ...params, limit: l, offset }
  );

  res.json({ page: p, limit: l, total, data: rows });
});

// Get by id
router.get("/:id", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM places WHERE id = :id", {
    id: Number(req.params.id),
  });
  if (!rows.length) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

// Create
router.post("/", async (req, res) => {
  const { value, error } = placeSchema.validate(req.body, { stripUnknown: true });
  if (error) return res.status(400).json({ error: error.message });

  const now = Date.now();
  const [result] = await pool.query(
    `INSERT INTO places (name, province, region, type, description, imageUrl, rating, lat, lng, createdAt, updatedAt)
     VALUES (:name, :province, :region, :type, :description, :imageUrl, :rating, :lat, :lng, :createdAt, :updatedAt)`,
    { ...value, createdAt: now, updatedAt: now }
  );

  const [rows] = await pool.query("SELECT * FROM places WHERE id = :id", {
    id: result.insertId,
  });
  res.status(201).json(rows[0]);
});

// Update
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [exists] = await pool.query("SELECT id FROM places WHERE id = :id", { id });
  if (!exists.length) return res.status(404).json({ error: "Not found" });

  const { value, error } = placeSchema.validate(req.body, { stripUnknown: true });
  if (error) return res.status(400).json({ error: error.message });

  const now = Date.now();
  await pool.query(
    `UPDATE places SET
      name=:name, province=:province, region=:region, type=:type,
      description=:description, imageUrl=:imageUrl, rating=:rating,
      lat=:lat, lng=:lng, updatedAt=:updatedAt
     WHERE id=:id`,
    { ...value, updatedAt: now, id }
  );

  const [rows] = await pool.query("SELECT * FROM places WHERE id=:id", { id });
  res.json(rows[0]);
});

// Delete
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [r] = await pool.query("DELETE FROM places WHERE id=:id", { id });
  if (r.affectedRows === 0) return res.status(404).json({ error: "Not found" });
  res.json({ ok: true });
});

export default router;
