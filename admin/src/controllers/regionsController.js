import {
  readCollection,
  writeCollection,
  sameId,
  createId,
  generateSlug,
} from "../data/database.js";

export const getAllRegions = async (_req, res) => {
  try {
    res.json(await readCollection("regions", []));
  } catch (error) {
    console.error("Error fetching regions:", error);
    res.status(500).json({ error: "Failed to fetch regions" });
  }
};

export const getRegionById = async (req, res) => {
  try {
    const regions = await readCollection("regions", []);
    const region = regions.find((r) => sameId(r.id, req.params.id));
    if (!region) return res.status(404).json({ error: "Region not found" });
    res.json(region);
  } catch (error) {
    console.error("Error fetching region:", error);
    res.status(500).json({ error: "Failed to fetch region" });
  }
};

export const createRegion = async (req, res) => {
  try {
    const {
      slug,
      url,
      title,
      metaTitle,
      metaDescription,
      preview,
      image,
      content,
      isActive = true,
      sortOrder = 0,
    } = req.body;

    if (!title) return res.status(400).json({ error: "title is required" });

    const regions = await readCollection("regions", []);
    const now = new Date().toISOString();
    const finalSlug = slug || generateSlug(title);

    const newRegion = {
      id: createId(regions),
      slug: finalSlug,
      url: url || `/regiony/${finalSlug}`,
      title,
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || preview || "",
      preview: preview || "",
      image: image || "",
      content: content || "",
      isActive,
      sortOrder,
      createdAt: now,
      updatedAt: now,
    };

    regions.push(newRegion);
    await writeCollection("regions", regions);
    res.status(201).json({ message: "Region created", data: newRegion });
  } catch (error) {
    console.error("Error creating region:", error);
    res.status(500).json({ error: "Failed to create region" });
  }
};

export const updateRegion = async (req, res) => {
  try {
    const regions = await readCollection("regions", []);
    const index = regions.findIndex((r) => sameId(r.id, req.params.id));
    if (index === -1) return res.status(404).json({ error: "Region not found" });

    regions[index] = {
      ...regions[index],
      ...req.body,
      id: regions[index].id,
      createdAt: regions[index].createdAt,
      updatedAt: new Date().toISOString(),
    };

    await writeCollection("regions", regions);
    res.json({ message: "Region updated", data: regions[index] });
  } catch (error) {
    console.error("Error updating region:", error);
    res.status(500).json({ error: "Failed to update region" });
  }
};

export const deleteRegion = async (req, res) => {
  try {
    const regions = await readCollection("regions", []);
    const next = regions.filter((r) => !sameId(r.id, req.params.id));
    if (next.length === regions.length) {
      return res.status(404).json({ error: "Region not found" });
    }
    await writeCollection("regions", next);
    res.json({ message: "Region deleted" });
  } catch (error) {
    console.error("Error deleting region:", error);
    res.status(500).json({ error: "Failed to delete region" });
  }
};
