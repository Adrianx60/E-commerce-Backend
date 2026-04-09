import express from "express";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();
app.use(express.json());

// Rutas
app.use("/auth", authRoutes);
app.use("/me", userRoutes);
app.use("/products", productRoutes);
app.use("/order", orderRoutes);

export default app;
