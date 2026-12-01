import {
  readCollection,
  writeCollection,
  sameId,
  createId,
} from "../data/database.js";

export function createCrudHandlers(collectionName, { required = [] } = {}) {
  return {
    list: async (_req, res) => {
      try {
        const items = await readCollection(collectionName, []);
        res.json(items);
      } catch (error) {
        console.error(`List ${collectionName} error:`, error);
        res.status(500).json({ error: `Failed to fetch ${collectionName}` });
      }
    },

    getById: async (req, res) => {
      try {
        const items = await readCollection(collectionName, []);
        const item = items.find((row) => sameId(row.id, req.params.id));
        if (!item) return res.status(404).json({ error: "Not found" });
        res.json(item);
      } catch (error) {
        console.error(`Get ${collectionName} error:`, error);
        res.status(500).json({ error: `Failed to fetch item` });
      }
    },

    create: async (req, res) => {
      try {
        for (const field of required) {
          if (req.body[field] == null || req.body[field] === "") {
            return res.status(400).json({ error: `Missing required field: ${field}` });
          }
        }

        const items = await readCollection(collectionName, []);
        const now = new Date().toISOString();
        const item = {
          ...req.body,
          id: createId(items),
          createdAt: now,
          updatedAt: now,
        };
        items.push(item);
        await writeCollection(collectionName, items);
        res.status(201).json({ message: "Created", data: item });
      } catch (error) {
        console.error(`Create ${collectionName} error:`, error);
        res.status(500).json({ error: "Failed to create item" });
      }
    },

    update: async (req, res) => {
      try {
        const items = await readCollection(collectionName, []);
        const index = items.findIndex((row) => sameId(row.id, req.params.id));
        if (index === -1) return res.status(404).json({ error: "Not found" });

        items[index] = {
          ...items[index],
          ...req.body,
          id: items[index].id,
          createdAt: items[index].createdAt,
          updatedAt: new Date().toISOString(),
        };
        await writeCollection(collectionName, items);
        res.json({ message: "Updated", data: items[index] });
      } catch (error) {
        console.error(`Update ${collectionName} error:`, error);
        res.status(500).json({ error: "Failed to update item" });
      }
    },

    remove: async (req, res) => {
      try {
        const items = await readCollection(collectionName, []);
        const next = items.filter((row) => !sameId(row.id, req.params.id));
        if (next.length === items.length) {
          return res.status(404).json({ error: "Not found" });
        }
        await writeCollection(collectionName, next);
        res.json({ message: "Deleted" });
      } catch (error) {
        console.error(`Delete ${collectionName} error:`, error);
        res.status(500).json({ error: "Failed to delete item" });
      }
    },
  };
}
