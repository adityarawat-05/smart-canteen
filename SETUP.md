# Smart Canteen - Setup & Implementation Guide

## Project Overview

Smart Canteen is a full-stack web application for ordering food from a college/hostel canteen. It features:
- **Backend**: Node.js/Express API with JSON-based database
- **Frontend**: React with Tailwind CSS
- **Authentication**: JWT-based auth with bcrypt password hashing
- **Features**: Menu management, order placement, order tracking

## Project Structure

```
Smart_Canteen/
├── backend/
│   ├── config/          # Configuration files
│   ├── controllers/      # Request handlers
│   ├── routes/          # API routes
│   ├── middlewares/      # Custom middlewares
│   ├── models/          # Data models
│   ├── utils/           # Utility functions
│   ├── data/            # JSON database files
│   ├── server.js        # Main server file
│   ├── .env             # Environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/   # React components
    │   ├── context/      # React contexts (Auth, Cart)
    │   ├── pages/        # Page components
    │   ├── lib/          # Utilities and API service
    │   └── App.js        # Root component
    ├── public/
    ├── .env              # Environment variables
    └── package.json
```

## Quick Setup

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The backend will run on `http://localhost:5000`

**Backend API Endpoints:**

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

#### Menu Items
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:id` - Get menu item by ID
- `GET /api/menu/category/:category` - Get items by category
- `POST /api/menu` - Create menu item (admin only)
- `PUT /api/menu/:id` - Update menu item (admin only)
- `DELETE /api/menu/:id` - Delete menu item (admin only)

#### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get orders (user's orders or all for admin)
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status (admin only)
- `PUT /api/orders/:id/cancel` - Cancel order
- `DELETE /api/orders/:id` - Delete order (admin only)

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will run on `http://localhost:3000`

## Environment Variables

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

## Default Test Credentials

### User (Student)
- Email: `test@student.com`
- Password: `password123`

### Admin
- Email: `admin@smartcanteen.com`
- Password: `password123`

You can create new accounts through the registration page.

## Database (JSON)

The backend uses JSON files for data storage located in `backend/data/`:

- `users.json` - User accounts with hashed passwords
- `menuItems.json` - Menu items with prices and categories
- `orders.json` - All orders placed by users

No external database required - everything is file-based!

## Key Features Implemented

### Authentication
✓ User registration with password validation
✓ User login with JWT tokens
✓ Password hashing with bcrypt
✓ Protected routes requiring authentication
✓ Admin role-based access control
✓ Token persistence in localStorage

### Menu Management
✓ View all menu items for students
✓ Admin can add/edit/delete menu items
✓ Items organized by category
✓ Price and availability tracking

### Order Management
✓ Users can place orders from cart
✓ Orders stored with user ID and timestamp
✓ Admin can view all orders
✓ Users can view their order history
✓ Admin can update order status (pending → ready → completed)
✓ Users can cancel pending orders

### Frontend Integration
✓ React Context for authentication and cart management
✓ Protected routes using ProtectedRoute component
✓ Real-time API calls with error handling
✓ Loading states on all async operations
✓ Responsive Tailwind CSS design

### Middleware & Security
✓ CORS enabled for frontend-backend communication
✓ JWT authentication middleware
✓ Error handling middleware
✓ Input validation on all endpoints
✓ Secure password hashing

## API Response Format

All API endpoints return JSON in this format:

```json
{
  "success": true/false,
  "message": "Response message",
  "data": { /* response data */ }
}
```

## Error Handling

### Common HTTP Status Codes
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## Usage Flow

### For Students:
1. Register account or Login
2. Browse marketplace to view menu items
3. Add items to cart
4. Proceed to checkout
5. Place order
6. View orders and track status

### For Admin:
1. Login with admin credentials
2. Marketplace dashboard to add/edit/delete items
3. View all orders in Orders page
4. Update order status (pending → confirmed → preparing → ready → completed)

## Troubleshooting

### Backend won't start
- Check if port 5000 is already in use
- Verify Node.js is installed: `node --version`
- Check for syntax errors: `npm start`

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check `.env` file has correct `REACT_APP_API_URL`
- Check browser console for CORS errors
- Verify REST client with `curl http://localhost:5000/api/health`

### Login not working
- Check backend is running
- Verify credentials in backend/data/users.json
- Check browser localStorage isn't blocking tokens
- Clear browser cache and try again

### Menu items not showing
- Ensure backend/data/menuItems.json exists and has data
- Check browser console for API errors
- Restart frontend server after backend changes

## Next Steps / Future Improvements

- [ ] Add payment integration (Razorpay/Stripe)
- [ ] Email notifications for order updates
- [ ] Push notifications for order status
- [ ] User ratings and reviews
- [ ] Order delivery/pickup confirmation
- [ ] Real database (MongoDB, PostgreSQL)
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Unit and integration tests
- [ ] Performance optimization

## Technology Stack

**Backend:**
- Node.js
- Express.js
- JWT (jsonwebtoken)
- bcryptjs
- CORS

**Frontend:**
- React 19
- React Router v7
- Tailwind CSS
- Framer Motion
- Context API

## Support & Contact

For issues or questions, check the logs and error messages carefully. Most issues are related to:
1. Port conflicts
2. Missing environment variables
3. Backend not running when frontend tries to connect
4. CORS configuration

---

**Created**: April 2024  
**Version**: 1.0.0
