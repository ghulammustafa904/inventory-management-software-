# 🏗️ System Architecture & Flow Diagrams

## 📊 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           React Frontend (Port 3000)                  │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐     │   │
│  │  │   Pages    │  │ Components │  │  Context   │     │   │
│  │  │ (Login,    │  │ (Sidebar,  │  │  (Auth,    │     │   │
│  │  │ Dashboard, │  │  Navbar,   │  │  Theme)    │     │   │
│  │  │ Inventory) │  │  Export)   │  │            │     │   │
│  │  └────────────┘  └────────────┘  └────────────┘     │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/HTTPS (Axios)
                            │ REST API Calls
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      API LAYER                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │        Node.js + Express (Port 5000)                  │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐     │   │
│  │  │   Routes   │→ │Controllers │→ │   Models   │     │   │
│  │  │ (Auth,     │  │ (Business  │  │ (Mongoose  │     │   │
│  │  │ Products,  │  │  Logic)    │  │  Schemas)  │     │   │
│  │  │ Stock)     │  │            │  │            │     │   │
│  │  └────────────┘  └────────────┘  └────────────┘     │   │
│  │         │                                             │   │
│  │         ▼                                             │   │
│  │  ┌────────────┐                                      │   │
│  │  │ Middleware │ (JWT Auth, Validation)               │   │
│  │  └────────────┘                                      │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ MongoDB Driver
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE LAYER                            │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              MongoDB (Port 27017)                     │   │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐      │   │
│  │  │Users │ │Prods │ │Stock │ │Suppl │ │Notif │      │   │
│  │  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘      │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Authentication Flow

```
┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. Enter credentials
     ▼
┌──────────────┐
│ Login Page   │
└────┬─────────┘
     │
     │ 2. POST /api/auth/login
     ▼
┌──────────────┐
│   Backend    │
│   Server     │
└────┬─────────┘
     │
     │ 3. Validate credentials
     │ 4. Hash password check
     ▼
┌──────────────┐
│   MongoDB    │
│   Database   │
└────┬─────────┘
     │
     │ 5. User found
     ▼
┌──────────────┐
│   Backend    │
│   Generate   │
│   JWT Token  │
└────┬─────────┘
     │
     │ 6. Return token + user data
     ▼
┌──────────────┐
│   Frontend   │
│   Store in   │
│   Context &  │
│   LocalStorage│
└────┬─────────┘
     │
     │ 7. Redirect to Dashboard
     ▼
┌──────────────┐
│  Dashboard   │
│  (Protected) │
└──────────────┘
```

---

## 📦 Inventory Management Flow

```
┌─────────────────────────────────────────────────────────┐
│                    INVENTORY FLOW                        │
└─────────────────────────────────────────────────────────┘

1. ADD PRODUCT
   User → Inventory Page → Click "Add Product" → Fill Form
   → Submit → POST /api/products → MongoDB → Success
   → Refresh List → Show Toast

2. SEARCH/FILTER
   User → Type in Search → Debounced Input → GET /api/products?search=...
   → MongoDB Query → Return Filtered Results → Update Table

3. EXPORT
   User → Click "Export CSV" → GET /api/products/export
   → Backend Generates CSV → Download File → Success Toast

4. UPDATE STOCK STATUS
   Product Quantity Changes → Pre-save Hook Triggered
   → Check Quantity vs Threshold → Update Status
   → Save to Database → Reflect in UI
```

---

## 💰 Stock Transaction Flow

```
┌─────────────────────────────────────────────────────────┐
│                  STOCK IN FLOW                           │
└─────────────────────────────────────────────────────────┘

User Input:
├─ Select Product
├─ Select Supplier
├─ Enter Invoice Number
├─ Enter Quantity
├─ Enter Purchase Price
└─ Submit

Backend Processing:
├─ Calculate Total Amount (Quantity × Price)
├─ Create StockIn Record
├─ Update Product:
│  ├─ Increase Quantity
│  └─ Update Cost Price
└─ Return Success

Result:
├─ Product Quantity Updated
├─ Transaction Recorded
└─ Inventory Synced

┌─────────────────────────────────────────────────────────┐
│                  STOCK OUT FLOW                          │
└─────────────────────────────────────────────────────────┘

User Input:
├─ Select Product
├─ Enter Customer Details
├─ Enter Invoice Number
├─ Enter Quantity
├─ Enter Selling Price
└─ Submit

Backend Processing:
├─ Validate Stock Availability
├─ Calculate Total Amount (Quantity × Price)
├─ Calculate Profit ((Selling - Cost) × Quantity)
├─ Create StockOut Record
├─ Update Product:
│  ├─ Decrease Quantity
│  ├─ Update Last Sold Date
│  └─ Update Status if needed
└─ Return Success

Result:
├─ Product Quantity Decreased
├─ Profit Calculated
├─ Transaction Recorded
└─ Invoice Generated
```

---

## 📊 Dashboard Data Flow

```
┌──────────────┐
│  Dashboard   │
│    Page      │
└──────┬───────┘
       │
       │ useEffect() on mount
       ▼
┌──────────────────────────────────────┐
│  Parallel API Calls                  │
├──────────────────────────────────────┤
│  1. GET /api/dashboard/stats         │
│  2. GET /api/dashboard/charts?type=  │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Backend Aggregation                 │
├──────────────────────────────────────┤
│  • Count products by status          │
│  • Calculate stock values            │
│  • Sum transactions                  │
│  • Calculate profits                 │
│  • Get recent transactions           │
│  • Aggregate chart data              │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Return JSON Response                │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Frontend State Update               │
├──────────────────────────────────────┤
│  • Update stat cards                 │
│  • Render charts                     │
│  • Display transactions              │
│  • Show animations                   │
└──────────────────────────────────────┘
```

---

## 🔔 Notification System Flow

```
┌─────────────────────────────────────────────────────────┐
│              NOTIFICATION TRIGGERS                       │
└─────────────────────────────────────────────────────────┘

Trigger Events:
├─ Product Quantity ≤ Low Stock Threshold
│  └─→ Create "Low Stock" Notification
│
├─ Product Not Sold for 30+ Days
│  └─→ Create "Dead Stock" Notification
│
├─ Auction End Date Approaching
│  └─→ Create "Auction Ending" Notification
│
└─ Product Quantity = 0
   └─→ Create "Out of Stock" Notification

Notification Flow:
┌──────────────┐
│   Trigger    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Create     │
│ Notification │
│   Record     │
└──────┬───────┘
       │
       ├─→ Save to Database
       │
       ├─→ Send Email (if configured)
       │
       └─→ Show in UI (Badge Count)

User Actions:
├─ View Notifications
├─ Mark as Read
└─ Export Notification Logs
```

---

## 📤 Export System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  EXPORT FLOW                             │
└─────────────────────────────────────────────────────────┘

Frontend:
┌──────────────┐
│ Export       │
│ Buttons      │
│ Component    │
└──────┬───────┘
       │
       ├─→ CSV Export
       │   ├─ Client-side: XLSX.utils.json_to_sheet()
       │   ├─ Convert to CSV
       │   ├─ Create Blob
       │   └─ Download via FileSaver
       │
       └─→ Excel Export
           ├─ Client-side: XLSX.utils.book_new()
           ├─ Create workbook
           ├─ Write to buffer
           └─ Download via FileSaver

Backend (Alternative):
┌──────────────┐
│ Export API   │
│ Endpoint     │
└──────┬───────┘
       │
       ├─→ Fetch Data from MongoDB
       ├─→ Apply Filters
       ├─→ Format Data
       ├─→ Generate CSV (json2csv)
       ├─→ Set Headers (Content-Type, Attachment)
       └─→ Stream File to Client

File Naming:
├─ Format: {module}-{timestamp}.{ext}
├─ Example: inventory-1234567890.csv
└─ Example: stock-out-1234567890.xlsx
```

---

## 🎨 Theme System Flow

```
┌─────────────────────────────────────────────────────────┐
│                  THEME MANAGEMENT                        │
└─────────────────────────────────────────────────────────┘

Initialization:
┌──────────────┐
│ ThemeContext │
│   Provider   │
└──────┬───────┘
       │
       ├─→ Check localStorage for saved theme
       ├─→ Default to Light Mode if not found
       └─→ Apply theme class to <html>

Toggle Flow:
┌──────────────┐
│    User      │
│ Clicks Theme │
│   Button     │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ toggleDark   │
│    Mode()    │
└──────┬───────┘
       │
       ├─→ Update State (darkMode = !darkMode)
       ├─→ Add/Remove 'dark' class from <html>
       ├─→ Save to localStorage
       └─→ Trigger Re-render

CSS Application:
├─ Light Mode: Default Tailwind classes
└─ Dark Mode: dark:bg-dark, dark:text-white, etc.
```

---

## 🔐 Security Layers

```
┌─────────────────────────────────────────────────────────┐
│                  SECURITY ARCHITECTURE                   │
└─────────────────────────────────────────────────────────┘

Layer 1: Frontend Protection
├─ PrivateRoute Component
├─ Check for JWT Token
├─ Redirect to Login if not authenticated
└─ Context-based Auth State

Layer 2: API Protection
├─ JWT Middleware (protect)
├─ Verify Token Signature
├─ Check Token Expiration
├─ Decode User ID
└─ Attach User to Request

Layer 3: Role Authorization
├─ authorize(...roles) Middleware
├─ Check User Role
├─ Allow/Deny Access
└─ Return 403 if Unauthorized

Layer 4: Data Validation
├─ Frontend Form Validation
├─ Backend Schema Validation (Mongoose)
├─ Express Validator (optional)
└─ Sanitize Inputs

Layer 5: Password Security
├─ Bcrypt Hashing (12 rounds)
├─ Salt Generation
├─ Secure Comparison
└─ No Plain Text Storage

Layer 6: Environment Security
├─ .env for Secrets
├─ .gitignore for .env
├─ No Hardcoded Credentials
└─ Separate Dev/Prod Configs
```

---

## 📱 Responsive Design Breakpoints

```
┌─────────────────────────────────────────────────────────┐
│              RESPONSIVE BREAKPOINTS                      │
└─────────────────────────────────────────────────────────┘

Mobile (320px - 767px):
├─ Single column layout
├─ Hamburger menu
├─ Stacked cards
├─ Full-width tables (scroll)
└─ Touch-optimized buttons

Tablet (768px - 1023px):
├─ Two column layout
├─ Collapsible sidebar
├─ Grid cards (2 columns)
├─ Responsive tables
└─ Medium-sized buttons

Desktop (1024px - 1919px):
├─ Multi-column layout
├─ Fixed sidebar
├─ Grid cards (3-4 columns)
├─ Full tables
└─ Standard buttons

Large Screen (1920px+):
├─ Wide layout
├─ Fixed sidebar
├─ Grid cards (4+ columns)
├─ Expanded tables
└─ Optimized spacing

Tailwind Classes:
├─ sm: 640px
├─ md: 768px
├─ lg: 1024px
├─ xl: 1280px
└─ 2xl: 1536px
```

---

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│              PRODUCTION DEPLOYMENT                       │
└─────────────────────────────────────────────────────────┘

Frontend (Vercel/Netlify):
┌──────────────┐
│   GitHub     │
│  Repository  │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Build      │
│   Process    │
│ npm run build│
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Static     │
│   Files      │
│   (build/)   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│    CDN       │
│ Distribution │
└──────────────┘

Backend (Heroku/Railway):
┌──────────────┐
│   GitHub     │
│  Repository  │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Deploy     │
│   Platform   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Node.js    │
│   Server     │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  MongoDB     │
│   Atlas      │
└──────────────┘

Environment Variables:
├─ Frontend: REACT_APP_API_URL
└─ Backend: MONGODB_URI, JWT_SECRET, etc.
```

---

This architecture provides a scalable, secure, and maintainable system! 🎉
