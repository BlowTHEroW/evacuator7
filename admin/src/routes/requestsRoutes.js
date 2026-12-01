import { Router } from "express";
import {
  readCollection,
  writeCollection,
  sameId,
  createId,
} from "../data/database.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

// Публичная заявка с сайта
router.post("/", async (req, res) => {
  try {
    const { name, phone, message = "", source = "site" } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ error: "name and phone are required" });
    }

    const requests = await readCollection("requests", []);
    const now = new Date().toISOString();
    const item = {
      id: createId(requests),
      name,
      phone,
      message,
      source,
      status: "new",
      createdAt: now,
      updatedAt: now,
    };
    requests.unshift(item);
    await writeCollection("requests", requests);
    res.status(201).json({ message: "Request created", data: item });
  } catch (error) {
    console.error("Create request error:", error);
    res.status(500).json({ error: "Failed to create request" });
  }
});

router.get("/", authMiddleware, async (_req, res) => {
  try {
    const requests = await readCollection("requests", []);
    const sorted = [...requests].sort((a, b) =>
      String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
    );
    res.json(sorted);
  } catch (error) {
    console.error("List requests error:", error);
    res.status(500).json({ error: "Failed to fetch requests" });
  }
});

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const requests = await readCollection("requests", []);
    const index = requests.findIndex((r) => sameId(r.id, req.params.id));
    if (index === -1) return res.status(404).json({ error: "Not found" });

    requests[index] = {
      ...requests[index],
      ...req.body,
      id: requests[index].id,
      createdAt: requests[index].createdAt,
      updatedAt: new Date().toISOString(),
    };
    await writeCollection("requests", requests);
    res.json({ message: "Updated", data: requests[index] });
  } catch (error) {
    console.error("Update request error:", error);
    res.status(500).json({ error: "Failed to update request" });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const requests = await readCollection("requests", []);
    const next = requests.filter((r) => !sameId(r.id, req.params.id));
    if (next.length === requests.length) {
      return res.status(404).json({ error: "Not found" });
    }
    await writeCollection("requests", next);
    res.json({ message: "Deleted" });
  } catch (error) {
    console.error("Delete request error:", error);
    res.status(500).json({ error: "Failed to delete request" });
  }
});

export default router;
