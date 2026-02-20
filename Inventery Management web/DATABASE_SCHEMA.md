# 📊 Database Schema Design

## Collections Overview

### 1. Users Collection
```javascript
{
  _id: ObjectId,
  fullName: String (required),
  email: String (required, unique, lowercase),
  phone: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['Admin', 'Manager', 'Staff'], default: 'Staff'),
  isActive: Boolean (default: true),
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  createdAt: Date (default: now)
}
```

### 2. Categories Collection
```javascript
{
  _id: ObjectId,
  name: String (required, unique),
  description: String,
  isActive: Boolean (default: true),
  createdBy: ObjectId (ref: User),
  createdAt: Date (default: now)
}
```

### 3. Suppliers Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  phone: String (required),
  address: String,
  company: String,
  isActive: Boolean (default: true),
  createdAt: Date (default: now)
}
```

### 4. Products Collection
```javascript
{
  _id: ObjectId,
  sku: String (required, unique),
  name: String (required),
  description: String,
  category: ObjectId (ref: Category, required),
  quantity: Number (default: 0),
  openingStock: Number (default: 0),
  openingStockDate: Date,
  costPrice: Number (required),
  sellingPrice: Number (required),
  lowStockThreshold: Number (default: 10),
  status: String (enum: ['Active', 'Low', 'Dead', 'Auction', 'Out of Stock'], default: 'Active'),
  lastSoldDate: Date,
  isActive: Boolean (default: true),
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

**Auto-calculated fields:**
- Status updates based on quantity and threshold
- Profit margin = sellingPrice - costPrice

### 5. StockIn Collection
```javascript
{
  _id: ObjectId,
  product: ObjectId (ref: Product, required),
  supplier: ObjectId (ref: Supplier, required),
  invoiceNumber: String (required),
  quantity: Number (required),
  purchasePrice: Number (required),
  totalAmount: Number (required, calculated),
  notes: String,
  createdBy: ObjectId (ref: User),
  createdAt: Date (default: now)
}
```

**Business Logic:**
- Automatically increases product quantity
- Updates product cost price

### 6. StockOut Collection
```javascript
{
  _id: ObjectId,
  product: ObjectId (ref: Product, required),
  customerName: String (required),
  customerPhone: String,
  customerEmail: String,
  invoiceNumber: String (required, unique),
  quantity: Number (required),
  sellingPrice: Number (required),
  totalAmount: Number (required, calculated),
  profit: Number (default: 0, calculated),
  notes: String,
  createdBy: ObjectId (ref: User),
  createdAt: Date (default: now)
}
```

**Business Logic:**
- Validates sufficient stock before processing
- Automatically decreases product quantity
- Calculates profit: (sellingPrice - costPrice) * quantity
- Updates product lastSoldDate

### 7. Auctions Collection
```javascript
{
  _id: ObjectId,
  product: ObjectId (ref: Product, required),
  minimumBidPrice: Number (required),
  currentBidPrice: Number (default: 0),
  startDate: Date (required),
  endDate: Date (required),
  status: String (enum: ['Active', 'Sold', 'Expired', 'Cancelled'], default: 'Active'),
  soldTo: String,
  soldPrice: Number,
  soldDate: Date,
  createdBy: ObjectId (ref: User),
  createdAt: Date (default: now)
}
```

**Business Logic:**
- Changes product status to 'Auction'
- When sold, updates product quantity to 0

### 8. Notifications Collection
```javascript
{
  _id: ObjectId,
  type: String (enum: ['Low Stock', 'Dead Stock', 'Auction Ending', 'Out of Stock'], required),
  title: String (required),
  message: String (required),
  product: ObjectId (ref: Product),
  isRead: Boolean (default: false),
  createdAt: Date (default: now)
}
```

## Relationships

```
Users (1) -----> (Many) Products [createdBy]
Users (1) -----> (Many) StockIn [createdBy]
Users (1) -----> (Many) StockOut [createdBy]
Users (1) -----> (Many) Auctions [createdBy]
Users (1) -----> (Many) Categories [createdBy]

Categories (1) -----> (Many) Products
Suppliers (1) -----> (Many) StockIn
Products (1) -----> (Many) StockIn
Products (1) -----> (Many) StockOut
Products (1) -----> (1) Auction
Products (1) -----> (Many) Notifications
```

## Indexes for Performance

```javascript
// Users
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ phone: 1 }, { unique: true })

// Products
db.products.createIndex({ sku: 1 }, { unique: true })
db.products.createIndex({ category: 1 })
db.products.createIndex({ status: 1 })
db.products.createIndex({ name: "text", sku: "text" })

// StockOut
db.stockouts.createIndex({ invoiceNumber: 1 }, { unique: true })
db.stockouts.createIndex({ createdAt: -1 })

// StockIn
db.stockins.createIndex({ createdAt: -1 })

// Notifications
db.notifications.createIndex({ isRead: 1 })
db.notifications.createIndex({ createdAt: -1 })
```

## Business Rules

### Stock Management
1. **Stock In**: Increases product quantity, updates cost price
2. **Stock Out**: Decreases quantity, validates availability, calculates profit
3. **Low Stock Alert**: Triggered when quantity <= lowStockThreshold
4. **Dead Stock**: Products not sold for 30+ days with quantity > 0

### Product Status Logic
```javascript
if (quantity <= 0) status = 'Out of Stock'
else if (quantity <= lowStockThreshold) status = 'Low'
else if (status !== 'Auction' && status !== 'Dead') status = 'Active'
```

### Profit Calculation
```javascript
profit = (sellingPrice - costPrice) * quantity
```

### Opening Stock Value
```javascript
openingStockValue = Σ(openingStock * costPrice) for all products
```

### Current Stock Value
```javascript
currentStockValue = Σ(quantity * costPrice) for all products
```

## Data Validation

### User
- Email: Valid email format, unique
- Phone: Valid phone format, unique
- Password: Minimum 6 characters, hashed with bcrypt

### Product
- SKU: Unique identifier
- Cost Price: Must be positive number
- Selling Price: Must be greater than cost price
- Quantity: Non-negative integer

### Stock Transactions
- Quantity: Must be positive integer
- Stock Out: Validates sufficient inventory before processing

## Sample Data

### Create Admin User
```javascript
{
  fullName: "Admin User",
  email: "admin@inventory.com",
  phone: "+1234567890",
  password: "admin123", // Will be hashed
  role: "Admin"
}
```

### Create Sample Product
```javascript
{
  sku: "PROD-001",
  name: "Laptop Dell XPS 15",
  category: "Electronics",
  quantity: 50,
  openingStock: 50,
  costPrice: 1200,
  sellingPrice: 1500,
  lowStockThreshold: 10,
  status: "Active"
}
```

## Migration Scripts

If you need to populate initial data, create a seed script:

```javascript
// backend/seed.js
const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  
  // Create admin user
  await User.create({
    fullName: 'Admin',
    email: 'admin@inventory.com',
    phone: '1234567890',
    password: 'admin123',
    role: 'Admin'
  });
  
  // Create categories
  await Category.insertMany([
    { name: 'Electronics', description: 'Electronic items' },
    { name: 'Clothing', description: 'Apparel and accessories' },
    { name: 'Food', description: 'Food items' }
  ]);
  
  console.log('Seed completed');
  process.exit(0);
}

seed();
```

Run with: `node seed.js`
