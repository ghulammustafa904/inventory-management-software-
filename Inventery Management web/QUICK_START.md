# ⚡ Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install MongoDB
Make sure MongoDB is installed and running on your system.

**Windows:**
```bash
# Download from https://www.mongodb.com/try/download/community
# Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas
```

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### Step 2: Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start server
npm start
```

✅ Backend running at: http://localhost:5000

### Step 3: Frontend Setup (Terminal 2)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start application
npm start
```

✅ Frontend running at: http://localhost:3000

### Step 4: Create Your First Account

1. Open browser: http://localhost:3000
2. Click "Sign Up"
3. Fill in your details:
   - Full Name: Your Name
   - Email: your@email.com
   - Phone: 1234567890
   - Password: password123
4. Click "Sign Up"
5. You'll be redirected to Dashboard!

### Step 5: Explore Features

**Dashboard** → View statistics and charts
**Inventory** → Add your first product
**Categories** → Create product categories
**Suppliers** → Add supplier information
**Stock In** → Record purchases
**Stock Out** → Process sales

---

## 🎯 Common Tasks

### Add a Product
1. Go to **Inventory**
2. Click **"Add Product"**
3. Fill in details (SKU, Name, Category, Price, Quantity)
4. Click **"Submit"**

### Record a Sale
1. Go to **Stock Out**
2. Click **"Add Stock Out"**
3. Select product and enter customer details
4. System automatically calculates profit!

### Export Data
Every page has **"Export CSV"** and **"Export Excel"** buttons
- Click to download current data
- Filters are applied to exports

### Change Theme
Click the **Sun/Moon icon** in top navbar to toggle Dark/Light mode

---

## 🔧 Configuration

### Change Port Numbers

**Backend (.env):**
```env
PORT=5000
```

**Frontend (.env):**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Email Configuration (for password reset)

Edit `backend/.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

**Gmail App Password:**
1. Go to Google Account Settings
2. Security → 2-Step Verification
3. App Passwords → Generate
4. Use generated password in .env

### MongoDB Atlas (Cloud Database)

Instead of local MongoDB:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory_db
```

---

## 🎨 Customization

### Change Color Scheme

Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: '#6366f1',    // Change to your color
  secondary: '#06b6d4',  // Change to your color
}
```

### Add New Menu Item

Edit `frontend/src/components/Sidebar.js`:
```javascript
const menuItems = [
  // ... existing items
  { path: '/new-page', icon: FiIcon, label: 'New Page' }
];
```

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if MongoDB is running
mongosh

# Check if port 5000 is available
netstat -ano | findstr :5000  # Windows
lsof -i :5000                 # Mac/Linux
```

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Can't login
- Check if backend is running
- Verify MONGODB_URI in .env
- Check browser console for errors

### Export not working
- Ensure you have data to export
- Check browser console for errors
- Verify API endpoint is accessible

---

## 📱 Mobile Responsive

The application is fully responsive:
- ✅ Desktop (1920px+)
- ✅ Laptop (1024px - 1919px)
- ✅ Tablet (768px - 1023px)
- ✅ Mobile (320px - 767px)

---

## 🔐 Default Credentials

After signup, you can manually update role in MongoDB:

```javascript
// Connect to MongoDB
mongosh

// Use database
use inventory_db

// Update user role to Admin
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "Admin" } }
)
```

---

## 📊 Sample Data

Want to test with sample data? Create `backend/seed.js`:

```javascript
const mongoose = require('mongoose');
const Category = require('./models/Category');
require('dotenv').config();

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  
  await Category.insertMany([
    { name: 'Electronics', description: 'Electronic devices' },
    { name: 'Clothing', description: 'Apparel and fashion' },
    { name: 'Food', description: 'Food and beverages' },
    { name: 'Books', description: 'Books and magazines' }
  ]);
  
  console.log('✅ Sample data created');
  process.exit(0);
}

seed();
```

Run: `node seed.js`

---

## 🚀 Production Deployment

### Backend (Heroku/Railway/Render)
1. Push code to GitHub
2. Connect repository to hosting
3. Set environment variables
4. Deploy!

### Frontend (Vercel/Netlify)
1. Run `npm run build`
2. Deploy `build` folder
3. Set environment variable: `REACT_APP_API_URL`

---

## 💡 Tips

1. **Use Chrome DevTools** for debugging
2. **Check Network tab** for API errors
3. **MongoDB Compass** for database visualization
4. **Postman** for API testing
5. **React DevTools** for component inspection

---

## 📞 Need Help?

- Check README.md for detailed documentation
- Review API_DOCUMENTATION.md for API details
- See DATABASE_SCHEMA.md for database structure

---

**Happy Coding! 🎉**
