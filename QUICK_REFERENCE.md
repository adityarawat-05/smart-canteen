# Quick Reference Guide - Smart Canteen

## 🚀 Quick Start (Copy & Paste)

### Terminal 1: Start Backend
```bash
cd Smart_Canteen/backend
node server.js
```
✅ Server runs on http://localhost:5000

### Terminal 2: Start Frontend  
```bash
cd Smart_Canteen/frontend
npm start
```
✅ App runs on http://localhost:3000

---

## 🔑 Test Accounts (Ready to Use!)

### Admin Dashboard Access
- **Email**: admin@smartcanteen.com
- **Password**: password123

### Student Access
- **Email**: test@student.com  
- **Password**: password123

---

## 📍 Important URLs

| Page | URL | Access |
|------|-----|--------|
| Home | http://localhost:3000 | Public |
| Login | http://localhost:3000/login | Public |
| Register | http://localhost:3000/register | Public |
| Marketplace | http://localhost:3000/marketplace | Protected |
| Checkout | http://localhost:3000/checkout | Protected |
| Orders | http://localhost:3000/orders | Protected |

---

## 🔧 Useful Commands

### Backend Commands
```bash
# Start server
node server.js

# Seed test data
npm run seed

# Check API health
curl http://localhost:5000/api/health

# View all users
cat backend/data/users.json

# View all menu items
cat backend/data/menuItems.json

# View all orders
cat backend/data/orders.json
```

### Frontend Commands
```bash
# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test

# Clear node modules and reinstall
rm -r node_modules package-lock.json
npm install
```

---

## 🗄️ Database File Locations

```
backend/data/
├── users.json        # All user accounts (admin + students)
├── menuItems.json    # All food items with prices
└── orders.json       # All customer orders
```

### Reset Database
```bash
cd backend/data
rm users.json menuItems.json orders.json
cd ..
npm run seed
```

---

## 🔐 Default Credentials Summary

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@smartcanteen.com | password123 |
| User | test@student.com | password123 |

*Create more accounts via /register page*

---

## 📊 API Quick Reference

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@smartcanteen.com","password":"password123"}'
```

### Get Menu Items
```bash
curl http://localhost:5000/api/menu
```

### Get Menu Item by ID
```bash
curl http://localhost:5000/api/menu/1
```

### Create Order (requires token)
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"items":[{"itemId":1,"quantity":2}],"totalAmount":500}'
```

---

## 🛠️ Troubleshooting Checklist

- [ ] Backend running? (Check http://localhost:5000/api/health)
- [ ] Frontend running? (Check http://localhost:3000)
- [ ] Node modules installed? (`npm install`)
- [ ] Test users created? (`npm run seed`)
- [ ] Port 5000 free? (Not used by other apps)
- [ ] .env files configured?

---

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
JWT_SECRET=smart_canteen_secret_key_2024_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 📂 File Structure

```
Smart_Canteen/
├── README.md
├── SETUP.md
├── IMPLEMENTATION_COMPLETE.md
├── QUICK_REFERENCE.md (this file)
├── backend/
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   ├── .env
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── middlewares/
│   ├── models/
│   ├── utils/
│   └── data/ (JSON database)
└── frontend/
    ├── src/
    ├── public/
    ├── package.json
    └── .env
```

---

## ✨ Feature Checklist

### Authentication ✅
- [x] User registration
- [x] User login
- [x] JWT tokens
- [x] Password hashing
- [x] Protected routes
- [x] Admin role check
- [x] Token expiry

### Menu Management ✅
- [x] View all items
- [x] Filter by category
- [x] Admin add items
- [x] Admin edit items
- [x] Admin delete items
- [x] Availability status

### Orders ✅
- [x] Create orders
- [x] View order history
- [x] Order status tracking
- [x] Admin update status
- [x] Cancel orders
- [x] Order totals

### Cart ✅
- [x] Add to cart
- [x] Remove from cart
- [x] Quantity management
- [x] Price calculation
- [x] Checkout flow

### UI/UX ✅
- [x] Responsive design
- [x] Loading states
- [x] Error messages
- [x] Success notifications
- [x] Form validation

---

## 🎯 Common Workflows

### Add Menu Item (Admin)
1. Login as admin
2. Go to /marketplace
3. Fill "Add New Menu Item" form
4. Click "Add Item"
5. Item appears in menu

### Place Order (Student)
1. Login as student
2. Go to /marketplace
3. Click "Add to Cart" on items
4. Go to /checkout
5. Review order
6. Click "Place Order"
7. See confirmation

### Track Order (Student)
1. Go to /orders page
2. See all your orders
3. View status (pending/preparing/ready/completed)
4. Cancel if pending

### Manage Orders (Admin)
1. Go to /orders page
2. See all customer orders
3. Change status in dropdown
4. View customer details
5. Delete if needed

---

## 🚨 Emergency Debug

### Check Backend Status
```bash
curl -i http://localhost:5000/api/health
```

### Check Frontend Loading
- Open browser DevTools (F12)
- Check Console tab for errors
- Check Network tab for failed requests

### View Backend Logs
```bash
# Terminal running node server.js
# Look for error messages
```

### Reset Everything
```bash
# Kill both servers (Ctrl+C)

# Backend reset
cd backend
rm -r data/*
npm run seed
node server.js

# Frontend reset (new terminal)
cd frontend
npm start
```

---

## 📚 File Purposes

| File | Purpose |
|------|---------|
| server.js | Main Express app entry point |
| seed.js | Create test users & menu items |
| .env | Environment configuration |
| controllers/ | Business logic for API routes |
| models/ | Data models (User, MenuItem, Order) |
| routes/ | API endpoint definitions |
| middlewares/ | Auth & error handling |
| api.js | Frontend API service layer |
| contexts/ | State management (Auth, Cart) |

---

## 🎨 UI Pages Overview

### Public Pages
- **Home** (`/`) - Welcome screen
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - New account creation  
- **About** (`/about`) - Project info
- **Contact** (`/contact`) - Contact details

### Protected Pages (Login Required)
- **Marketplace** (`/marketplace`) - Browse & manage items
- **Checkout** (`/checkout`) - Review & place order
- **Orders** (`/orders`) - Order history & tracking

---

## 💡 Tips & Tricks

1. **Add multiple items quickly**: Click "Add to Cart" multiple times
2. **Check order in database**: View `backend/data/orders.json`
3. **Debug mode**: Use browser DevTools Network tab to see API calls
4. **Test as admin**: See order totals and status options
5. **Create new user**: Use /register page (no signup code needed)

---

## ⚡ Performance Notes

- No database queries (all file-based)
- Instant menu loading
- Real-time order updates
- Lightweight JSON files
- No server dependencies beyond npm packages

---

## 🔄 Restart Checklist

If things break:
1. Stop both servers (Ctrl+C)
2. Wait 2 seconds
3. Start backend: `node server.js`
4. Start frontend: `npm start`
5. Refresh browser
6. Try again

---

## 📞 Quick Help

**Backend won't start?**
```bash
cd backend
npm install
node server.js
```

**Frontend showing errors?**
```bash
cd frontend  
npm install
npm start
```

**Can't login?**
```bash
cd backend
npm run seed
# Creates test accounts
```

**Lost menu items?**
```bash
cd backend
npm run seed
# Restores default menu
```

---

**You're all set! Enjoy using Smart Canteen! 🍽️**

*Remember: Backend on 5000, Frontend on 3000*
