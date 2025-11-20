const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User'); // User Model එක import කළා

// Config
dotenv.config();

// --- Sample Products ---
const sampleProducts = [
  { description: "The Bitter Truth Cocktail Bar Pack", category: "Temporary & Specialty Packages", price: 44.01, cost: 29.45, qty: 150, upc: "850000000000" },
  { description: "Organic Green Juice", category: "Beverages", price: 12.00, cost: 5.00, qty: 50, upc: "850000000001" },
  { description: "Gourmet Coffee Beans 1kg", category: "Beverages", price: 45.00, cost: 25.00, qty: 30, upc: "850000000002" },
  { description: "Choco Delight Dessert Box", category: "Snacks", price: 25.00, cost: 15.00, qty: 20, upc: "850000000003" },
  { description: "Artisan Cheese Platter", category: "Food", price: 30.00, cost: 18.00, qty: 10, upc: "850000000004" },
  { description: "Fresh Bakery Selection", category: "Food", price: 20.00, cost: 10.00, qty: 40, upc: "850000000005" }
];

// --- Sample Users ---
const sampleUsers = [
  {
    username: 'admin',
    fullName: 'System Administrator',
    role: 'admin',
    pin: '1234', // Admin PIN
    password: 'password123' // Admin requires password
  },
  {
    username: 'kelly',
    fullName: 'Kelly Smith',
    role: 'cashier',
    pin: '1111', // Cashier PIN
    // Cashier doesn't strict need password based on our schema, but good to have
  }
];

const importData = async () => {
  try {
    // 👇 ඔයාගේ MongoDB Link එක (කලින් දැම්ම එකම) මෙතන තියෙන්න ඕනෙ
    await mongoose.connect("mongodb+srv://admin:Sajith123@cluster0.rnypjbt.mongodb.net/?appName=Cluster0"); 

    console.log('🔥 MongoDB Connected...');

    // Clear old data
    await Product.deleteMany();
    await User.deleteMany(); // පරණ users ලා මකනවා
    console.log('🧹 Old Data Cleared...');

    // Insert new data
    await Product.insertMany(sampleProducts);
    await User.insertMany(sampleUsers); // අලුත් users ලා දානවා
    
    console.log('✅ Data Imported Successfully (Products & Users)!');

    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();