import { Router } from "express";
import { readObject, writeObject } from "../data/database.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const pages = await readObject("pages", {});
    res.json(pages);
  } catch (error) {
    console.error("List pages error:", error);
    res.status(500).json({ error: "Failed to fetch pages" });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const pages = await readObject("pages", {});
    const page = pages[req.params.slug];
    if (!page) return res.status(404).json({ error: "Page not found" });
    res.json(page);
  } catch (error) {
    console.error("Get page error:", error);
    res.status(500).json({ error: "Failed to fetch page" });
  }
});

router.put("/:slug", authMiddleware, async (req, res) => {
  try {
    const slug = req.params.slug;
    const pages = await readObject("pages", {});
    const now = new Date().toISOString();
    const prev = pages[slug] || {};

    const next = {
      ...prev,
      ...req.body,
      slug,
      updatedAt: now,
      createdAt: prev.createdAt || now,
    };

    if (!next.title) {
      return res.status(400).json({ error: "title is required" });
    }

    pages[slug] = next;
    await writeObject("pages", pages);
    res.json({ message: "Updated", data: next });
  } catch (error) {
    console.error("Update page error:", error);
    res.status(500).json({ error: "Failed to update page" });
  }
});

export default router;
