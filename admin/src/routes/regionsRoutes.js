import { Router } from "express";
import {
  getAllRegions,
  getRegionById,
  createRegion,
  updateRegion,
  deleteRegion,
} from "../controllers/regionsController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/", getAllRegions);
router.get("/:id", getRegionById);
router.post("/", authMiddleware, createRegion);
router.put("/:id", authMiddleware, updateRegion);
router.delete("/:id", authMiddleware, deleteRegion);

export default router;
