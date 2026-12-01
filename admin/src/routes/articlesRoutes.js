import { Router } from "express";
import { createCrudHandlers } from "../utils/crudFactory.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();
const crud = createCrudHandlers("articles", { required: ["title", "slug"] });

router.get("/", crud.list);
router.get("/:id", crud.getById);
router.post("/", authMiddleware, crud.create);
router.put("/:id", authMiddleware, crud.update);
router.delete("/:id", authMiddleware, crud.remove);

export default router;
