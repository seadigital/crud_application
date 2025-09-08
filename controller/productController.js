import Product from "../models/productModels.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const { name, price, description } = req.body;

    console.log('logic hit')

    const product = await Product.create({
      name,
      price,
      description,
      userId: req.user.userId
    });
    
    res.status(201).json(product);
    console.log('product creation')
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// GET ALL PRODUCTS FOR LOGGED-IN USER
export const getUserProducts = async (req, res) => {
  try {
    const products = await Product.find({ userId: req.user.id });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};
