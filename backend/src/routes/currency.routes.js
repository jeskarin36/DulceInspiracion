import express from "express";

const router = express.Router();

let cache = null;
let cachedAt = 0;
const CACHE_MS = 30 * 60 * 1000;

const parseBcvRate = (html) => {
  const dolarSection = html.match(/id=["']dolar["'][\s\S]{0,2500}/i)?.[0];
  if (!dolarSection) return null;

  const value = dolarSection.match(/<(?:strong|span)[^>]*>\s*([\d.,]+)\s*</i)?.[1];
  if (!value) return null;

  const normalized = value.replace(/\./g, "").replace(",", ".");
  const rate = Number(normalized);
  return Number.isFinite(rate) && rate > 0 ? rate : null;
};

router.get("/bcv", async (_req, res) => {
  const now = Date.now();
  if (cache && now - cachedAt < CACHE_MS) {
    return res.json(cache);
  }

  try {
    const dolarApiResponse = await fetch("https://ve.dolarapi.com/v1/dolares/oficial");
    if (dolarApiResponse.ok) {
      const oficial = await dolarApiResponse.json();
      const rate = Number(oficial.promedio || oficial.venta || oficial.compra);
      if (Number.isFinite(rate) && rate > 0) {
        cache = {
          currency: "USD",
          source: "BCV (DolarAPI)",
          rate,
          updatedAt: oficial.fechaActualizacion || new Date().toISOString(),
        };
        cachedAt = now;
        return res.json(cache);
      }
    }

    const response = await fetch("https://www.bcv.org.ve/", {
      headers: { "User-Agent": "Mozilla/5.0 DulceInspiracion/1.0" },
    });
    if (!response.ok) throw new Error(`BCV respondió ${response.status}`);

    const html = await response.text();
    const rate = parseBcvRate(html);
    if (!rate) throw new Error("No se encontró la tasa USD del BCV");

    cache = {
      currency: "USD",
      source: "Banco Central de Venezuela",
      rate,
      updatedAt: new Date().toISOString(),
    };
    cachedAt = now;
    res.json(cache);
  } catch (error) {
    console.error("Error obteniendo tasa BCV:", error);
    res.status(502).json({ error: "No se pudo obtener la tasa oficial del BCV" });
  }
});

export default router;
