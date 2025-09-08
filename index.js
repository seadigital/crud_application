import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { urlencoded } from "express";

import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js"; // <-- Add this line

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json()); // <-- This must come before your routes
app.use(urlencoded({ extended: true })); // To handle URL-encoded data

// Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes); // <-- Add this line

// MongoDB Connection
mongoose.connect(process.env.DATABASE)
  .then(() => {
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch(err => console.error(err));