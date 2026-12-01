import {
  readCollection,
  writeCollection,
  sameId,
  createId,
  generateSlug,
} from "../data/database.js";

export const getAllServices = async (_req, res) => {
  try {
    const services = await readCollection("services", []);
    res.json(services);
  } catch (error) {
    console.error("Error fetching services:", error);
    res.status(500).json({ error: "Failed to fetch services" });
  }
};

export const getServiceById = async (req, res) => {
  try {
    const services = await readCollection("services", []);
    const service = services.find((s) => sameId(s.id, req.params.id));
    if (!service) return res.status(404).json({ error: "Service not found" });
    res.json(service);
  } catch (error) {
    console.error("Error fetching service:", error);
    res.status(500).json({ error: "Failed to fetch service" });
  }
};

export const createService = async (req, res) => {
  try {
    const {
      slug,
      url,
      menu_title,
      title,
      metaTitle,
      metaDescription,
      preview,
      image,
      icon,
      content,
      isActive = true,
      sortOrder = 0,
    } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "title and content are required" });
    }

    const services = await readCollection("services", []);
    const now = new Date().toISOString();
    const finalSlug = slug || generateSlug(title);

    const newService = {
      id: createId(services),
      slug: finalSlug,
      url: url || `/uslugi/${finalSlug}`,
      menu_title: menu_title || title,
      title,
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || preview || "",
      preview: preview || "",
      image: image || "",
      icon: icon || "",
      content,
      isActive,
      sortOrder,
      createdAt: now,
      updatedAt: now,
    };

    services.push(newService);
    await writeCollection("services", services);
    res.status(201).json({ message: "Service created", data: newService });
  } catch (error) {
    console.error("Error creating service:", error);
    res.status(500).json({ error: "Failed to create service" });
  }
};

export const updateService = async (req, res) => {
  try {
    const services = await readCollection("services", []);
    const index = services.findIndex((s) => sameId(s.id, req.params.id));
    if (index === -1) return res.status(404).json({ error: "Service not found" });

    services[index] = {
      ...services[index],
      ...req.body,
      id: services[index].id,
      createdAt: services[index].createdAt,
      updatedAt: new Date().toISOString(),
    };

    await writeCollection("services", services);
    res.json({ message: "Service updated", data: services[index] });
  } catch (error) {
    console.error("Error updating service:", error);
    res.status(500).json({ error: "Failed to update service" });
  }
};

export const deleteService = async (req, res) => {
  try {
    const services = await readCollection("services", []);
    const next = services.filter((s) => !sameId(s.id, req.params.id));
    if (next.length === services.length) {
      return res.status(404).json({ error: "Service not found" });
    }
    await writeCollection("services", next);
    res.json({ message: "Service deleted" });
  } catch (error) {
    console.error("Error deleting service:", error);
    res.status(500).json({ error: "Failed to delete service" });
  }
};

export const searchServices = async (req, res) => {
  try {
    const q = String(req.query.q || "").toLowerCase().trim();
    if (!q) return res.json([]);

    const services = await readCollection("services", []);
    const results = services.filter((s) =>
      [s.title, s.metaTitle, s.content, s.menu_title, s.slug]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(q))
    );
    res.json(results);
  } catch (error) {
    console.error("Error searching services:", error);
    res.status(500).json({ error: "Failed to search services" });
  }
};
