import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import {
  services,
  regions,
  auth,
  dashboard,
  upload,
  pricing,
  articles,
  requests,
  pages,
} from "./routes/index.js";
import { initializeDatabase } from "./data/database.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGINS?.split(",") || true,
    credentials: true,
  })
);

app.use(
  "/api/",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    message: "Too many requests from this IP",
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));
app.use("/uploads", express.static(path.resolve(__dirname, "../uploads")));

app.use("/api/services", services);
app.use("/api/regions", regions);
app.use("/api/pricing", pricing);
app.use("/api/articles", articles);
app.use("/api/requests", requests);
app.use("/api/pages", pages);
app.use("/api/auth", auth);
app.use("/api/uploads", upload);
app.use("/api/dashboard", dashboard);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.use((err, _req, res, _next) => {
  console.error(err.stack || err);
  res.status(500).json({ error: err.message || "Internal server error" });
});

await initializeDatabase();

app.listen(PORT, () => {
  console.log(`🚀 Admin API running on http://localhost:${PORT}`);
});
