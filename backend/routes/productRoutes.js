import express from 'express';
import Product from '../models/productModel.js';

const router = express.Router();

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// ✅ POST a new product (for seeding)
router.post('/', async (req, res) => {
  try {
    const { name, description, price, image } = req.body;
    const newProduct = new Product({ name, description, price, image });
    await newProduct.save();
    res.status(201).json({ message: 'Product created successfully' });
  } catch (err) {
    res.status(400).json({ error: 'Error creating product' });
  }
});

export default router;
