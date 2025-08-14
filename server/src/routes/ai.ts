import express from "express";
import { chatWithAi } from "../controllers/aichat";
const router = express.Router();

router.post("/chat", chatWithAi);

export default router;
