# 🔌 API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected routes require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 🔐 Auth Endpoints

### 1. Sign Up
**POST** `/auth/signup`

**Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123",
  "role": "Staff" // optional: Admin, Manager, Staff
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "Staff"
  }
}
```

### 2. Login
**POST** `/auth/login`

**Body:**
```json
{
  "emailOrPhone": "john@example.com",
  "password": "password123"
}
```

**Response:** Same as Sign Up

### 3. Forgot Password
**POST** `/auth/forgot-password`

**Body:**
```json
{
  "email": "john@example.com"
}
```

### 4. Reset Password
**POST** `/auth/reset-password/:token`

**Body:**
```json
{
  "password": "newpassword123"
}
```

---

## 📊 Dashboard Endpoints

### 1. Get Dashboard Stats
**GET** `/dashboard/stats`

**Headers:** Authorization required

**Response:**
```json
{
  "success": true,
  "data": {
    "totalProducts": 150,
    "lowStockProducts": 12,
    "deadStockProducts": 5,
    "auctionProducts": 3,
    "openingStockValue": 50000,
    "currentStockValue": 45000,
    "totalStockIn": 100000,
    "totalStockOut": 80000,
    "totalProfit": 15000,
    "recentTransactions": [...]
  }
}
```

### 2. Get Chart Data
**GET** `/dashboard/charts?type=sales&period=7`

**Query Params:**
- `type`: sales | category
- `period`: number of days (default: 7)

---

## 📦 Product Endpoints

### 1. Get All Products
**GET** `/products?search=laptop&category=electronics&status=Active&page=1&limit=10`

**Query Params:**
- `search`: Search by name or SKU
- `category`: Filter by category ID
- `status`: Active | Low | Dead | Auction
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [...],
  "totalPages": 5,
  "currentPage": 1,
  "total": 50
}
```

### 2. Get Single Product
**GET** `/products/:id`

### 3. Create Product
**POST** `/products`

**Headers:** Authorization required (Admin/Manager)

**Body:**
```json
{
  "sku": "PROD-001",
  "name": "Laptop Dell XPS",
  "description": "High-end laptop",
  "category": "category_id",
  "quantity": 50,
  "openingStock": 50,
  "openingStockDate": "2024-01-01",
  "costPrice": 1200,
  "sellingPrice": 1500,
  "lowStockThreshold": 10
}
```

### 4. Update Product
**PUT** `/products/:id`

**Headers:** Authorization required (Admin/Manager)

### 5. Delete Product
**DELETE** `/products/:id`

**Headers:** Authorization required (Admin only)

### 6. Export Products
**GET** `/products/export?search=&category=&status=`

**Response:** CSV file download

### 7. Get Dead Stock
**GET** `/products/dead-stock`

**Response:**
```json
{
  "success": true,
  "data": [...],
  "totalValue": 5000
}
```

---

## 📥 Stock In Endpoints

### 1. Create Stock In
**POST** `/stock/in`

**Headers:** Authorization required (Admin/Manager)

**Body:**
```json
{
  "product": "product_id",
  "supplier": "supplier_id",
  "invoiceNumber": "INV-001",
  "quantity": 100,
  "purchasePrice": 1200,
  "notes": "Bulk purchase"
}
```

### 2. Get Stock In History
**GET** `/stock/in?startDate=2024-01-01&endDate=2024-12-31&page=1&limit=10`

### 3. Export Stock In
**GET** `/stock/in/export?startDate=&endDate=`

**Response:** CSV file download

---

## 📤 Stock Out Endpoints

### 1. Create Stock Out
**POST** `/stock/out`

**Headers:** Authorization required

**Body:**
```json
{
  "product": "product_id",
  "customerName": "Jane Smith",
  "customerPhone": "9876543210",
  "customerEmail": "jane@example.com",
  "invoiceNumber": "SALE-001",
  "quantity": 2,
  "sellingPrice": 1500,
  "notes": "Regular sale"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "totalAmount": 3000,
    "profit": 600,
    ...
  }
}
```

### 2. Get Stock Out History
**GET** `/stock/out?startDate=&endDate=&page=1&limit=10`

### 3. Export Stock Out
**GET** `/stock/out/export?startDate=&endDate=`

---

## 🏷️ Category Endpoints

### 1. Get All Categories
**GET** `/categories`

### 2. Create Category
**POST** `/categories`

**Headers:** Authorization required (Admin/Manager)

**Body:**
```json
{
  "name": "Electronics",
  "description": "Electronic items and gadgets"
}
```

### 3. Export Categories
**GET** `/categories/export`

---

## 👥 Supplier Endpoints

### 1. Get All Suppliers
**GET** `/suppliers`

### 2. Create Supplier
**POST** `/suppliers`

**Headers:** Authorization required (Admin/Manager)

**Body:**
```json
{
  "name": "Tech Supplies Inc",
  "email": "contact@techsupplies.com",
  "phone": "1234567890",
  "company": "Tech Supplies Inc",
  "address": "123 Tech Street, Silicon Valley"
}
```

### 3. Export Suppliers
**GET** `/suppliers/export`

---

## 💰 Auction Endpoints

### 1. Get All Auctions
**GET** `/auctions`

### 2. Create Auction
**POST** `/auctions`

**Headers:** Authorization required (Admin/Manager)

**Body:**
```json
{
  "product": "product_id",
  "minimumBidPrice": 500,
  "startDate": "2024-01-01",
  "endDate": "2024-01-31"
}
```

### 3. Update Auction
**PUT** `/auctions/:id`

**Body:**
```json
{
  "status": "Sold",
  "soldTo": "Customer Name",
  "soldPrice": 750,
  "soldDate": "2024-01-15"
}
```

### 4. Export Auctions
**GET** `/auctions/export`

---

## 🔔 Notification Endpoints

### 1. Get All Notifications
**GET** `/notifications`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "type": "Low Stock",
      "title": "Low Stock Alert",
      "message": "Product XYZ is running low",
      "product": {...},
      "isRead": false,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 2. Mark as Read
**PUT** `/notifications/:id/read`

### 3. Export Notifications
**GET** `/notifications/export`

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Role Admin is not authorized"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## Rate Limiting

Currently no rate limiting implemented. For production, consider adding:
- express-rate-limit
- helmet for security headers
- express-mongo-sanitize for NoSQL injection prevention

## Testing with Postman

1. Import the API endpoints
2. Set environment variable: `BASE_URL = http://localhost:5000/api`
3. After login, save token to environment
4. Use `{{BASE_URL}}` and `{{TOKEN}}` in requests

## CORS Configuration

Currently allows all origins. For production, update in `server.js`:
```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```
