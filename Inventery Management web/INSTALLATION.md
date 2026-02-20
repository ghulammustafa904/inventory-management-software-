# 🚀 Installation Commands

## Quick Installation Guide

### 1️⃣ Backend Installation

```bash
# Navigate to backend directory
cd backend

# Install all dependencies
npm install

# Dependencies that will be installed:
# - express (^4.18.2)
# - mongoose (^7.5.0)
# - bcryptjs (^2.4.3)
# - jsonwebtoken (^9.0.2)
# - dotenv (^16.3.1)
# - cors (^2.8.5)
# - express-validator (^7.0.1)
# - nodemailer (^6.9.5)
# - json2csv (^6.0.0-alpha.2)
# - multer (^1.4.5-lts.1)
# - nodemon (^3.0.1) [dev]

# Start the backend server
npm start

# OR for development with auto-reload
npm run dev
```

**Backend will run on:** `http://localhost:5000`

---

### 2️⃣ Frontend Installation

```bash
# Navigate to frontend directory
cd frontend

# Install all dependencies
npm install

# Dependencies that will be installed:
# - react (^18.2.0)
# - react-dom (^18.2.0)
# - react-router-dom (^6.16.0)
# - axios (^1.5.0)
# - chart.js (^4.4.0)
# - react-chartjs-2 (^5.2.0)
# - framer-motion (^10.16.4)
# - sweetalert2 (^11.7.31)
# - react-hot-toast (^2.4.1)
# - xlsx (^0.18.5)
# - file-saver (^2.0.5)
# - react-icons (^4.11.0)
# - aos (^2.3.4)
# - tailwindcss (^3.3.3)
# - react-scripts (5.0.1)

# Start the frontend application
npm start
```

**Frontend will run on:** `http://localhost:3000`

---

### 3️⃣ MongoDB Setup

#### Option A: Local MongoDB

**Windows:**
```bash
# Download from: https://www.mongodb.com/try/download/community
# Install and start MongoDB service
net start MongoDB
```

**macOS:**
```bash
# Install via Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

**Linux (Ubuntu/Debian):**
```bash
# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

#### Option B: MongoDB Atlas (Cloud)

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update `.env` file:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory_db
```

---

### 4️⃣ Environment Configuration

#### Backend `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/inventory_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:3000
```

#### Frontend `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

### 5️⃣ Gmail Configuration (for Password Reset)

1. Go to Google Account: https://myaccount.google.com/
2. Security → 2-Step Verification (enable it)
3. Security → App Passwords
4. Generate new app password
5. Copy password to backend `.env` file:
```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=generated_app_password_here
```

---

## 🔧 Troubleshooting Installation

### Backend Issues

**Problem: MongoDB connection error**
```bash
# Check if MongoDB is running
mongosh

# If not running, start it:
# Windows:
net start MongoDB

# Mac:
brew services start mongodb-community

# Linux:
sudo systemctl start mongodb
```

**Problem: Port 5000 already in use**
```bash
# Find process using port 5000
# Windows:
netstat -ano | findstr :5000

# Mac/Linux:
lsof -i :5000

# Kill the process or change PORT in .env
```

**Problem: Module not found**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

### Frontend Issues

**Problem: Port 3000 already in use**
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :3000
kill -9 <PID>

# Or run on different port:
PORT=3001 npm start
```

**Problem: Tailwind CSS not working**
```bash
# Reinstall dependencies
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Problem: Build fails**
```bash
# Clear cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 📦 Complete Installation Script

### Windows (PowerShell)
```powershell
# Backend
cd backend
npm install
Start-Process npm start

# Frontend (new terminal)
cd frontend
npm install
npm start
```

### Mac/Linux (Bash)
```bash
# Backend
cd backend
npm install
npm start &

# Frontend
cd frontend
npm install
npm start
```

---

## ✅ Verification Steps

### 1. Check Backend
```bash
# Test backend health
curl http://localhost:5000/api/health

# Expected response:
# {"success":true,"message":"Server is running"}
```

### 2. Check Frontend
- Open browser: http://localhost:3000
- Should see login page
- No console errors

### 3. Check MongoDB
```bash
# Connect to MongoDB
mongosh

# List databases
show dbs

# Use inventory database
use inventory_db

# List collections (after creating first user)
show collections
```

---

## 🎯 First Time Setup

### 1. Create Admin Account
```bash
# Open browser: http://localhost:3000/signup
# Fill in details:
# - Full Name: Admin User
# - Email: admin@inventory.com
# - Phone: 1234567890
# - Password: admin123
# Click Sign Up
```

### 2. Update Role to Admin
```bash
# Connect to MongoDB
mongosh

# Use database
use inventory_db

# Update user role
db.users.updateOne(
  { email: "admin@inventory.com" },
  { $set: { role: "Admin" } }
)

# Verify
db.users.findOne({ email: "admin@inventory.com" })
```

### 3. Create Sample Categories
```bash
# In MongoDB shell
db.categories.insertMany([
  { name: "Electronics", description: "Electronic devices", isActive: true, createdAt: new Date() },
  { name: "Clothing", description: "Apparel and fashion", isActive: true, createdAt: new Date() },
  { name: "Food", description: "Food and beverages", isActive: true, createdAt: new Date() }
])
```

---

## 🚀 Production Deployment

### Backend (Heroku Example)
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
heroku config:set EMAIL_USER=your_email
heroku config:set EMAIL_PASS=your_password

# Deploy
git push heroku main
```

### Frontend (Vercel Example)
```bash
# Install Vercel CLI
npm i -g vercel

# Build
npm run build

# Deploy
vercel --prod

# Set environment variable in Vercel dashboard:
# REACT_APP_API_URL=https://your-backend-url.com/api
```

---

## 📝 Post-Installation Checklist

- ✅ Backend running on port 5000
- ✅ Frontend running on port 3000
- ✅ MongoDB connected
- ✅ Can access login page
- ✅ Can create account
- ✅ Can login successfully
- ✅ Dashboard loads with data
- ✅ Can add categories
- ✅ Can add products
- ✅ Export buttons work
- ✅ Dark mode toggle works

---

## 🆘 Support

If you encounter any issues:

1. Check console logs (browser & terminal)
2. Verify all environment variables
3. Ensure MongoDB is running
4. Check port availability
5. Review error messages
6. Clear browser cache
7. Restart servers

---

**Installation Complete! 🎉**

Your E-Store Inventory Management System is ready to use!
