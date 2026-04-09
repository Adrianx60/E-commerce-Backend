import { Router } from "express";
import { auth, authToken } from "../controllers/authController.js";

const router = Router();
router.post("/", auth);
router.post("/token", authToken);

export default router;
