import { Router } from "express";
import { getMe, updateMe, updateAddress } from "../controllers/userController.js";

const router = Router();
router.get("/", getMe);
router.patch("/", updateMe);
router.patch("/address", updateAddress);

export default router;
