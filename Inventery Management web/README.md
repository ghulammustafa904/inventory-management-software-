# 🚀 E-Store Inventory Management System

A fully responsive, modern, production-ready inventory management web application built with React, Node.js, Express, and MongoDB.

## ✨ Features

### 🔐 Authentication System
- Sign Up with full validation
- Login with email/phone
- JWT authentication
- Password reset via email
- Role-based access control (Admin, Manager, Staff)

### 📊 Core Modules
- **Dashboard**: Real-time stats, charts, and analytics
- **Inventory Management**: Complete product CRUD with search/filter
- **Opening Stock**: Track initial inventory
- **Stock In**: Record purchases from suppliers
- **Stock Out**: Process sales with automatic inventory updates
- **Dead Stock Management**: Identify and manage unsold inventory
- **Auction System**: Convert dead stock to auctions
- **Reports**: Comprehensive reporting with date filters
- **Supplier Management**: Maintain supplier database
- **Category Management**: Organize products by categories
- **Notifications**: Real-time alerts for low stock, dead stock, etc.

### 🎨 Design Features
- Smooth animations (Framer Motion)
- Dark/Light mode toggle
- Glassmorphism UI
- Fully responsive design
- Modern gradient color scheme
- Toast notifications
- Modal confirmations

### 📤 Export Functionality
**Every page includes:**
- Export to CSV button
- Export to Excel button
- Filtered data export support

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Framer Motion
- Chart.js
- Axios
- XLSX & File-Saver
- SweetAlert2
- React Hot Toast
- AOS (Animate On Scroll)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt.js
- Nodemailer
- JSON2CSV
- CORS

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Edit `.env` file with your settings:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/inventory_db
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:3000
```

4. Start the server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment:
Edit `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the application:
```bash
npm start
```

Application will open at `http://localhost:3000`

## 📁 Project Structure

```
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth & validation
│   ├── utils/           # Helper functions
│   └── server.js        # Entry point
│
├── frontend/
│   ├── public/          # Static files
│   └── src/
│       ├── components/  # Reusable components
│       ├── pages/       # Page components
│       ├── context/     # React context (Auth, Theme)
│       ├── services/    # API calls
│       ├── utils/       # Helper functions
│       └── App.js       # Main component
```

## 🔑 Default User Roles

After signup, you can manually update user roles in MongoDB:
- **Admin**: Full access to all features
- **Manager**: Can manage inventory, stock, suppliers
- **Staff**: Can view and process stock out

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password

### Products
- `GET /api/products` - Get all products (with filters)
- `POST /api/products` - Create product
- `GET /api/products/:id` - Get single product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/export` - Export products to CSV
- `GET /api/products/dead-stock` - Get dead stock

### Stock Management
- `POST /api/stock/in` - Record stock in
- `GET /api/stock/in` - Get stock in history
- `GET /api/stock/in/export` - Export stock in data
- `POST /api/stock/out` - Record stock out
- `GET /api/stock/out` - Get stock out history
- `GET /api/stock/out/export` - Export stock out data

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/charts` - Get chart data

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `GET /api/categories/export` - Export categories

### Suppliers
- `GET /api/suppliers` - Get all suppliers
- `POST /api/suppliers` - Create supplier
- `GET /api/suppliers/export` - Export suppliers

### Auctions
- `GET /api/auctions` - Get all auctions
- `POST /api/auctions` - Create auction
- `PUT /api/auctions/:id` - Update auction
- `GET /api/auctions/export` - Export auctions

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `GET /api/notifications/export` - Export notifications

## 🎯 Key Features Implementation

### Export Functionality
Every page includes CSV and Excel export:
```javascript
import ExportButtons from '../components/ExportButtons';

<ExportButtons 
  data={yourData} 
  filename="export-name"
  apiExport={apiExportFunction} // optional
/>
```

### Authentication
Protected routes use JWT tokens:
```javascript
import PrivateRoute from './components/PrivateRoute';

<Route path="/dashboard" element={
  <PrivateRoute>
    <Dashboard />
  </PrivateRoute>
} />
```

### Dark Mode
Toggle between light and dark themes:
```javascript
import { useTheme } from './context/ThemeContext';

const { darkMode, toggleDarkMode } = useTheme();
```

## 🔒 Security Features
- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Role-based authorization
- Input validation
- CORS configuration

## 🚀 Production Deployment

### Backend
1. Set production environment variables
2. Use process manager (PM2)
3. Configure reverse proxy (Nginx)
4. Enable HTTPS

### Frontend
1. Build production bundle: `npm run build`
2. Deploy to hosting (Vercel, Netlify, etc.)
3. Update API URL in environment

## 📝 License
MIT License

## 👨‍💻 Developer
Built with ❤️ by Senior Developer

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support
For support, email your-email@example.com

---

**Note**: This is a production-ready system with enterprise-level features. Make sure to configure all environment variables properly before deployment.
