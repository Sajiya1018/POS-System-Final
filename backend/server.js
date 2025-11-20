const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Models
const Product = require('./models/Product');
const Transaction = require('./models/Transaction');
const User = require('./models/User'); // User Model එක

const app = express();
const PORT = process.env.PORT || 5000; // Cloud platform එකෙන් දෙන port එක පාවිච්චි කරන්න

// 1. Middleware
app.use(cors({
  origin: ["http://localhost:5173"], // Frontend Port එක
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json()); // Body data (JSON) කියවන්න

// 2. Database Connection
const connectDB = async () => {
  try {
    // 👇 ඔයාගේ working MongoDB Link එක මෙතනට Paste කරන්න
    await mongoose.connect("mongodb+srv://admin:Sajith123@cluster0.rnypjbt.mongodb.net/?appName=Cluster0"); 
    console.log("✅ MongoDB Connected Successfully! 🔥");
  } catch (error) {
    console.error("❌ Database Connection Failed:", error.message);
    // process.exit(1); // Server crash වෙන එක නවත්තමු
  }
};

// 3. --- API ROUTES ---

// PRODUCTS: Get all products (Frontend search and list)
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// --- UPDATE ROUTE (PUT) ---
// Product එකේ ID එක අරගෙන update කරනවා
app.put('/api/products/:id', async (req, res) => {
  try {
    const productId = req.params.id;
    const { cost, price, qty } = req.body;
    
    // Product එක හොයාගෙන update කරනවා
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { cost, price, qty },
      { new: true } // update කරපු record එකම ආපහු ගන්න
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // සාර්ථක update වූ Product එක යවනවා
    res.json({ message: 'Product updated successfully', product: updatedProduct });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// TRANSACTIONS: Save a new transaction (Checkout)
app.post('/api/transactions', async (req, res) => {
  try {
    const newTransaction = new Transaction(req.body);
    const savedTransaction = await newTransaction.save();
    res.status(201).json(savedTransaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// USERS: Login (Authentication)
app.post('/api/users/login', async (req, res) => {
  try {
    const { username, pin } = req.body;
    const user = await User.findOne({ username });

    if (!user || user.pin !== pin) {
      // 401 Unauthorized error send කරනවා
      return res.status(401).json({ message: 'Invalid Username or PIN' });
    }
    
    // User data send කරනවා
    res.json({
      _id: user._id,
      username: user.username,
      fullName: user.fullName,
      role: user.role,
      message: "Login Successful!"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Default Route
app.get('/', (req, res) => {
  res.send('API is Running Successfully! 🚀');
});

// 4. --- START SERVER ---
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
  connectDB();
});