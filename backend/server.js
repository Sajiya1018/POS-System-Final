const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Models
const Product = require('./models/Product');
const Transaction = require('./models/Transaction');
const User = require('./models/User'); 
const Store = require('./models/Store');
const Customer = require('./models/Customer'); 
const ServiceTicket = require('./models/ServiceTicket'); // Service Ticket

const app = express();
const PORT = process.env.PORT || 5000; 

// 1. Middleware
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://127.0.0.1:5173", "http://127.0.0.1:5174"], 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json()); // Body data (JSON) කියවන්න

// 2. Database Connection
const connectDB = async () => {
  try {
    // 👇 ඔයාගේ working MongoDB Link එක මෙතනට Paste කරන්න
    await mongoose.connect("mongodb+srv://admin:Sajith123@cluster0.rnypjbt.mongodb.net/pos-system?appName=Cluster0"); 
    console.log("✅ MongoDB Connected Successfully! 🔥");
  } catch (error) {
    console.error("❌ Database Connection Failed:", error.message);
  }
};

// 3. --- API ROUTES ---

// USERS: Create new user (REGISTRATION)
app.post('/api/users', async (req, res) => {
  try {
    const { username, fullName, role, pin, password } = req.body;
    const userExists = await User.findOne({ username });
    if (userExists) { return res.status(400).json({ message: 'Username already exists' }); }
    const newUser = await User.create({ username, fullName, role, pin, password });
    res.status(201).json({ _id: newUser._id, username: newUser.username, fullName: newUser.fullName, role: newUser.role, status: newUser.status, createdAt: newUser.createdAt, message: "User Created Successfully!" });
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
      return res.status(401).json({ message: 'Invalid Username or PIN' });
    }
    const updatedUser = await User.findByIdAndUpdate(user._id, { lastLogin: Date.now() }, { new: true });
    res.json({ _id: updatedUser._id, username: updatedUser.username, fullName: updatedUser.fullName, role: updatedUser.role, lastLogin: updatedUser.lastLogin, message: "Login Successful!" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// USERS: Get all Users (READ)
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// USERS: Delete User (DELETE)
app.delete('/api/users/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) { return res.status(404).json({ message: 'User not found' }); }
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PRODUCTS: Get all products (READ)
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PRODUCTS: Update product (PUT)
app.put('/api/products/:id', async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedProduct) { return res.status(404).json({ message: 'Product not found' }); }
    res.json({ message: 'Product updated successfully', product: updatedProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// STORE CONFIG ROUTES
app.put('/api/store', async (req, res) => {
  try {
    const updatedConfig = await Store.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(updatedConfig);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- SERVICE TICKET ROUTES ---

// SERVICE TICKETS: Create new ticket (POST)
app.post('/api/tickets', async (req, res) => {
  try {
    const newTicket = new ServiceTicket(req.body);
    const savedTicket = await newTicket.save();
    res.status(201).json(savedTicket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// SERVICE TICKETS: Get single ticket by ID (READ ONE) <-- ADD THIS
app.get('/api/tickets/:id', async (req, res) => {
  try {
    const ticket = await ServiceTicket.findById(req.params.id)
      .populate('customer', 'fullName phoneNumber');
      
    if (!ticket) { return res.status(404).json({ message: 'Ticket not found' }); }
    
    res.json(ticket);
  } catch (error) {
    // If ID format is invalid, MongoDB throws a cast error (e.g., ID is too short)
    res.status(500).json({ error: 'Invalid Ticket ID format.' });
  }
});

// SERVICE TICKETS: Get all tickets (READ)
app.get('/api/tickets', async (req, res) => {
  try {
    const tickets = await ServiceTicket.find()
      .populate('customer', 'fullName phoneNumber') 
      .sort({ dateReceived: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// SERVICE TICKETS: Update existing ticket (PUT) <-- Fixes the 500 Error
app.put('/api/tickets/:id', async (req, res) => {
  try {
    const updatedTicket = await ServiceTicket.findByIdAndUpdate(
      req.params.id,
      req.body, // Update with the data sent from frontend
      { new: true }
    );
    if (!updatedTicket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }
    res.json(updatedTicket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// TRANSACTIONS: Save a new transaction (POST)
app.post('/api/transactions', async (req, res) => {
  try {
    const { items } = req.body;
    for (const item of items) {
        await Product.findByIdAndUpdate(item._id, { $inc: { qty: -item.qty } });
    }
    const newTransaction = new Transaction(req.body);
    const savedTransaction = await newTransaction.save();
    console.log(`✅ Transaction saved and Inventory updated: ${savedTransaction._id}`);
    res.status(201).json(savedTransaction);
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