import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import {
  DATA_DIR,
  ensureDataFiles,
  readCollection,
  writeCollection,
  readObject,
  writeObject,
  sameId,
  createId,
} from "./store.js";

const JWT_SECRET = process.env.JWT_SECRET || "secret-key-change-in-production";

let ready;

export async function initializeDatabase() {
  if (ready) return ready;

  ready = (async () => {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@evacuator7.by";
    const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";

    await ensureDataFiles({
      users: {},
      services: [],
      regions: [],
      pricing: [],
      articles: [],
      requests: [],
      pages: {},
      settings: {
        siteTitle: "Эвакуатор Минск 24/7",
        siteDescription: "Вызов эвакуатора в Минске — быстро, недорого, 24/7",
      },
    });

    const users = await readObject("users", {});
    if (!users[adminEmail]) {
      users[adminEmail] = {
        id: uuidv4(),
        email: adminEmail,
        password: bcrypt.hashSync(adminPassword, 10),
        role: "admin",
        createdAt: new Date().toISOString(),
      };
      await writeObject("users", users);
    }

    console.log(`✅ Admin data ready in ${DATA_DIR}`);
  })();

  return ready;
}

export const getDatabase = () => ({
  users: () => readObject("users", {}),
  services: () => readCollection("services", []),
  regions: () => readCollection("regions", []),
  pricing: () => readCollection("pricing", []),
  articles: () => readCollection("articles", []),
  requests: () => readCollection("requests", []),
  settings: () => readObject("settings", {}),
});

export const generateSlug = (text = "") =>
  String(text)
    .toLowerCase()
    .replace(/[а-яё]/gi, (char) => {
      const map = {
        а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh",
        з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
        п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "c",
        ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
      };
      return map[char.toLowerCase()] ?? "";
    })
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

export const hashPassword = (password) => bcrypt.hashSync(password, 10);
export const verifyPassword = (password, hash) => bcrypt.compareSync(password, hash);

export const generateToken = (user) =>
  jwt.sign(
    { email: user.email, role: user.role || "admin", id: user.id },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
};

export {
  readCollection,
  writeCollection,
  readObject,
  writeObject,
  sameId,
  createId,
  DATA_DIR,
};

export default getDatabase;
