# Smart Canteen - Food Ordering & Billing System

A full-stack web application for ordering food from college/hostel canteens with real-time order tracking.

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ installed
- npm or yarn package manager

### 1. Backend Setup (5 minutes)

```bash
cd backend
npm install
npm start
```

✅ Backend running on `http://localhost:5000`

### 2. Frontend Setup (5 minutes)

```bash
cd frontend
npm install
npm start
```

✅ Frontend running on `http://localhost:3000`

## 📋 Features

### For Students
- 🔐 User registration and login with JWT authentication
- 🍔 Browse menu items by category
- 🛒 Add items to cart and checkout
- 💳 Place orders with automatic billing
- 📦 Track order status in real-time
- ❌ Cancel pending orders

### For Admin
- 📊 Manage menu items (add, edit, delete)
- 👀 View all customer orders
- ⚡ Update order status (pending → ready → completed)
- 👥 Monitor student ordering activity

## 🏗️ Architecture

```
Frontend (React)          Backend (Express)          Database (JSON)
├── Login/Register        ├── Auth Routes            ├── users.json
├── Marketplace          ├── Menu Routes            ├── menuItems.json
├── Cart                 ├── Order Routes           └── orders.json
├── Checkout       ←→    ├── JWT Auth
└── Orders               ├── Controllers
                        └── Models
```

## 🔐 Authentication

- **Method**: JWT (JSON Web Tokens)
- **Password**: Bcrypt hashing
- **Token Storage**: localStorage
- **Expiry**: 7 days

## 📁 Project Structure

```
Smart_Canteen/
├── backend/
│   ├── config/         # Database and constants
│   ├── controllers/     # Business logic
│   ├── routes/         # API routes
│   ├── middlewares/     # Auth & error handling
│   ├── models/         # Data models
│   ├── data/           # JSON database
│   └── server.js       # Entry point
│
└── frontend/
    ├── src/
    │   ├── pages/      # Page components
    │   ├── components/ # UI components
    │   ├── context/    # Auth & Cart contexts
    │   ├── lib/        # API service & utilities
    │   └── App.js      # Root component
    └── package.json
```

## 📚 API Documentation

### Authentication
```
POST   /api/auth/register     - Register new user
POST   /api/auth/login        - Login user
GET    /api/auth/me           - Get current user
```

### Menu Items
```
GET    /api/menu              - Get all items
GET    /api/menu/:id          - Get item by ID
GET    /api/menu/category/:cat - Get items by category
POST   /api/menu              - Create item (admin)
PUT    /api/menu/:id          - Update item (admin)
DELETE /api/menu/:id          - Delete item (admin)
```

### Orders
```
POST   /api/orders            - Create order
GET    /api/orders            - Get orders
GET    /api/orders/:id        - Get order by ID
PUT    /api/orders/:id/status - Update status (admin)
PUT    /api/orders/:id/cancel - Cancel order
DELETE /api/orders/:id        - Delete order (admin)
```

## 🧪 Test Credentials

### Student Account
- **Email**: test@student.com
- **Password**: password123

### Admin Account
- **Email**: admin@smartcanteen.com
- **Password**: password123

Or create new accounts via registration page.

## 🔧 Environment Variables

### Backend (.env)
```
PORT=5000
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 📦 Dependencies

### Backend
- express (REST API)
- cors (Cross-origin requests)
- dotenv (Environment variables)
- jsonwebtoken (JWT auth)
- bcryptjs (Password hashing)

### Frontend
- react (UI library)
- react-router-dom (Navigation)
- tailwind-css (Styling)
- framer-motion (Animations)

## 🎯 Workflow

### Placing an Order
1. User logs in
2. Browses marketplace
3. Adds items to cart
4. Proceeds to checkout
5. Places order
6. Receives order confirmation
7. Views status in Orders page

### Managing Orders (Admin)
1. Login as admin
2. View all pending orders
3. Update order status
4. Students see real-time updates

## 🛡️ Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Role-based access control
- ✅ Input validation
- ✅ CORS protection
- ✅ Error handling middleware

## 📝 Data Persistence

All data is stored in JSON files:
- **Users**: Hashed passwords, role, timestamps
- **Menu Items**: Name, price, category, availability
- **Orders**: User ID, items, total, status, timestamp

No database setup required!

## 🚀 Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Deploy to Heroku, Railway, or AWS
4. Update frontend `REACT_APP_API_URL`

### Frontend
1. Run `npm build`
2. Deploy to Vercel, Netlify, or GitHub Pages
3. Ensure API URL is correct in production

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Backend won't start | Check port 5000 is free, run `npm install` |
| Can't connect to API | Ensure backend is running, check `.env` file |
| Login fails | Verify credentials, check `backend/data/users.json` |
| Menu items missing | Restart backend, check `menuItems.json` exists |

## 📚 Documentation

For detailed setup instructions, API reference, and troubleshooting, see [SETUP.md](./SETUP.md)

## 🎓 Learning Outcomes

This project demonstrates:
- Full-stack JavaScript development
- REST API design and implementation
- JWT authentication & authorization
- React hooks and Context API
- Responsive UI design with Tailwind CSS
- JSON file-based data persistence
- Error handling and validation

## 📄 License

MIT License - feel free to use for learning

## 👨‍💻 Author

Created as a Smart Canteen Ordering System for college/hostel management.

---

**Happy ordering! 🍽️**
