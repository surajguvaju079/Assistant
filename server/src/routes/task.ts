import express from "express";
import { authMiddleware } from "../middleware/auth";
import TaskController from "../controllers/task";

const router = express.Router();

router.post("/create", authMiddleware, TaskController.createTask);
router.get("/get", authMiddleware, TaskController.getTasks);
router.get("/get/:id", authMiddleware, TaskController.getTaskById);
router.put("/update/:id", authMiddleware, TaskController.updateTask);
router.delete("/delete/:id", authMiddleware, TaskController.deleteTask);

export default router;
