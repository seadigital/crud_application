import express from "express";
import { auth } from "../midware/middleWare.js";
import { createProduct, getUserProducts, updateProduct, deleteProduct } from "../controller/productController.js";

const router = express.Router();

router.post("/", auth, createProduct);
router.get("/", auth, getUserProducts);
router.put("/:id", auth, updateProduct);
router.delete("/:id", auth, deleteProduct);

export default router;
