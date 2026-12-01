import { Router } from "express";
import {
  readCollection,
  writeCollection,
  sameId,
} from "../data/database.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

router.use(authMiddleware);

router.get("/stats", async (_req, res) => {
  try {
    const [services, regions, articles, requests, pricing] = await Promise.all([
      readCollection("services", []),
      readCollection("regions", []),
      readCollection("articles", []),
      readCollection("requests", []),
      readCollection("pricing", []),
    ]);

    res.json({
      servicesCount: services.length,
      regionsCount: regions.length,
      articlesCount: articles.length,
      requestsCount: requests.length,
      pricingCount: pricing.length,
      newRequestsCount: requests.filter((r) => r.status === "new").length,
    });
  } catch (err) {
    console.error("Stats error:", err);
    res.status(500).json({ error: "Ошибка получения статистики" });
  }
});

router.get("/today-requests", async (_req, res) => {
  try {
    const requests = await readCollection("requests", []);
    const today = new Date().toISOString().slice(0, 10);
    const todayRequests = requests
      .filter((r) => String(r.createdAt || "").slice(0, 10) === today)
      .slice(0, 20);
    res.json(todayRequests);
  } catch (err) {
    console.error("Today requests error:", err);
    res.status(500).json({ error: "Ошибка получения заявок" });
  }
});

router.get("/recent-requests", async (_req, res) => {
  try {
    const requests = await readCollection("requests", []);
    const recent = [...requests].sort((a, b) =>
      String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
    );
    res.json(recent.slice(0, 20));
  } catch (err) {
    console.error("Recent requests error:", err);
    res.status(500).json({ error: "Ошибка получения заявок" });
  }
});

router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: "status is required" });

    const requests = await readCollection("requests", []);
    const index = requests.findIndex((r) => sameId(r.id, req.params.id));
    if (index === -1) return res.status(404).json({ error: "Заявка не найдена" });

    requests[index] = {
      ...requests[index],
      status,
      updatedAt: new Date().toISOString(),
    };
    await writeCollection("requests", requests);
    res.json({ message: "Статус обновлён", data: requests[index] });
  } catch (err) {
    console.error("Status update error:", err);
    res.status(500).json({ error: "Ошибка обновления статуса" });
  }
});

export default router;
