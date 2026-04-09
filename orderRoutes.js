import { Router } from "express";
import { createOrder, getMyOrders, getOrder, mercadopagoIPN } from "../controllers/orderController.js";

const router = Router();
router.post("/", createOrder);
router.get("/me/orders", getMyOrders);
router.get("/:orderId", getOrder);
router.post("/ipn/mercadopago", mercadopagoIPN);

export default router;
