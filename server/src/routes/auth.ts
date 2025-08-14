import express from "express";
import AuthController from "../controllers/auth";
import { authMiddleware } from "../middleware/auth";

const router = express.Router();

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.get("/", authMiddleware, AuthController.getUsers);

export default router;
