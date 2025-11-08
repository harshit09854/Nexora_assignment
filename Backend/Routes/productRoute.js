import express from "express";
import productController from "../controller/productController.js";
const router = express.Router();
const { getProducts } = productController;
router.get("/", getProducts);

export default router;
