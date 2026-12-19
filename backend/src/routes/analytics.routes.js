import express from "express";
import { pool } from "../config/db.js";

const router = express.Router();

export async function ensureAnalyticsTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS analytics_visitors (
      visitor_id VARCHAR(80) PRIMARY KEY,
      first_seen TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      last_seen TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS analytics_whatsapp (
      id BIGSERIAL PRIMARY KEY,
      visitor_id VARCHAR(80),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

router.post("/visit", async (req, res) => {
  try {
    const visitorId = String(req.body?.visitorId || "").slice(0, 80);
    if (!visitorId) return res.status(400).json({ error: "visitorId es requerido" });
    await pool.query(
      `INSERT INTO analytics_visitors (visitor_id, first_seen, last_seen)
       VALUES ($1, NOW(), NOW())
       ON CONFLICT (visitor_id) DO UPDATE SET last_seen = NOW()`,
      [visitorId]
    );
    res.sendStatus(204);
  } catch (error) {
    console.error("Error registrando visita:", error);
    res.status(500).json({ error: "No se pudo registrar la visita" });
  }
});

router.post("/whatsapp", async (req, res) => {
  try {
    const visitorId = String(req.body?.visitorId || "").slice(0, 80) || null;
    await pool.query("INSERT INTO analytics_whatsapp (visitor_id) VALUES ($1)", [visitorId]);
    res.sendStatus(204);
  } catch (error) {
    console.error("Error registrando WhatsApp:", error);
    res.status(500).json({ error: "No se pudo registrar el clic" });
  }
});

router.get("/stats", async (_req, res) => {
  try {
    const [visitors, whatsapp] = await Promise.all([
      pool.query("SELECT COUNT(*)::int AS total FROM analytics_visitors"),
      pool.query("SELECT COUNT(*)::int AS total FROM analytics_whatsapp"),
    ]);
    res.json({
      visitors: visitors.rows[0].total,
      whatsapp: whatsapp.rows[0].total,
    });
  } catch (error) {
    console.error("Error obteniendo estadísticas:", error);
    res.status(500).json({ error: "No se pudieron obtener las estadísticas" });
  }
});

export default router;
