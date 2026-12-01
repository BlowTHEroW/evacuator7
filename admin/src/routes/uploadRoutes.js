import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs-extra";
import { fileURLToPath } from "url";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.resolve(__dirname, "../../uploads");
await fs.ensureDir(uploadDir);

const router = Router();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `admin-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: Number(process.env.MAX_FILE_SIZE || 5_000_000) },
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|svg|webp/;
    const ok = allowed.test(path.extname(file.originalname).toLowerCase());
    cb(ok ? null : new Error("Invalid file type"), ok);
  },
});

router.post("/", authMiddleware, upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  res.json({
    success: true,
    filename: req.file.filename,
    url: `/uploads/${req.file.filename}`,
  });
});

router.get("/list", authMiddleware, async (_req, res) => {
  try {
    const files = await fs.readdir(uploadDir);
    res.json(files.filter((name) => !name.startsWith(".")));
  } catch (error) {
    console.error("Upload list error:", error);
    res.status(500).json({ error: "Failed to list uploads" });
  }
});

export default router;
