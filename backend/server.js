const express = require("express");
const server = express();
const port = 3000;
const { request, response } = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const { DB_URI } = process.env;
const Product = require("./models/product");

// Middleware
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(cors()); 

// Connect to the database
mongoose
  .connect(DB_URI)
  .then(() => {
    server.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((error) => {
    console.log("Error connecting to the database", error.message);
  });

// Routes

// GET - Check if server is live
server.get("/", (request, response) => {
  response.send("Live");
});

// GET - Fetch all products
server.get("/products", async (request, response) => {
  try {
    const products = await Product.find();
    response.send(products);
  } catch (error) {
    response.status(500).json({ message: error.message });
  }
});

// GET - Fetch single product by id
server.get("/products/:id", async (request, response) => {
  const { id } = request.params;
  try {
    const product = await Product.findOne({ id: id });
    if (!product) {
      return response.status(404).json({ message: "Product not found" });
    }
    response.send(product);
  } catch (error) {
    response.status(500).json({ message: error.message });
  }
});

// POST - Add new product
server.post("/add-product", async (request, response) => {
  const { productName, brand, image, price } = request.body;

  const id = Date.now().toString() + Math.floor(Math.random() * 1000);
  
  const newProduct = new Product({
    id,
    productName,
    brand,
    image,
    price,
  });
  try {
    await newProduct.save();
    response.status(201).json(newProduct);
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
});

// DELETE - Remove product by id
server.delete("/products/:id", async (request, response) => {
  const { id } = request.params;
  try {
    const deletedProduct = await Product.findOneAndDelete({ id: id });
    if (!deletedProduct) {
      return response.status(404).json({ message: "Product not found" });
    }
    response.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    response.status(404).json({ message: error.message });
  }
});

// PATCH - Update product by id 
server.patch("/products/:id", async (request, response) => {
  const { id } = request.params;
  const { productName, brand, image, price } = request.body;
  try {
    const updatedProduct = await Product.findOneAndUpdate(
      { id: id },
      { productName, brand, image, price },
      { new: true }
    );
    if (!updatedProduct) {
      return response.status(404).json({ message: "Product not found" });
    }
    response.status(200).json(updatedProduct);
  } catch (error) {
    response.status(404).json({ message: error.message });
  }
});