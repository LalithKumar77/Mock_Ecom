# MockE-ComCart Backend

A RESTful API backend for an e-commerce shopping cart application built with Node.js, Express, and MongoDB.

## 🎥 Demo Video

Check out the live demo of the application: [MockE-ComCart Demo](https://youtu.be/0mwRG7dgvag)

## 📋 Features

- **User Authentication**: JWT-based authentication with secure cookie storage
- **Product Management**: Browse and search products
- **Shopping Cart**: Add, update, remove items, and checkout
- **Session Management**: Persistent cart storage per user
- **Error Handling**: Comprehensive error handling and validation
- **Logging**: Request logging with Morgan middleware

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Logging**: Morgan
- **Security**: bcryptjs for password hashing

## 📦 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (v4.4 or higher)
- npm or yarn package manager

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/LalithKumar77/Mock_Ecom.git
cd Mock_Ecom/backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

The application uses default configuration, but you can customize it in `db/db.js` and `server.js`:

- **MongoDB URI**: Default is `mongodb://127.0.0.1:27017/ecom-store`
- **Port**: Default is `3000`
- **JWT_SECRET**:test
- **JWT_REFRESH_SECRET**:testr
- **PRODUCTION**:false

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# For Windows (if installed as a service)
net start MongoDB

# For Linux/Mac
sudo systemctl start mongod
```

### 5. Run the Server

**Development mode:**
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Documentation

Refer to [API_README.md](./API_README.md) for detailed API documentation.

### Quick API Overview

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

#### Products
- `GET /api/products` - Get all products

#### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:id` - Update item quantity (increment/decrement)
- `DELETE /api/cart/:id` - Remove item from cart
- `POST /api/cart/checkout` - Checkout cart

## 📁 Project Structure

```
backend/
├── controllers/           # Route controllers
│   ├── authController.js
│   ├── cartController.js
│   └── productController.js
├── db/                    # Database configuration
│   └── db.js
├── middlewares/           # Custom middleware
│   ├── authMiddleware.js
│   └── morganLogger.js
├── models/                # Mongoose models
│   ├── Cart.js
│   ├── Product.js
│   └── User.js
├── routes/                # API routes
│   ├── authRoute.js
│   ├── cartRoute.js
│   └── productRoute.js
├── utils/                 # Utility functions
│   └── jwtUtils.js
├── server.js              # Application entry point
├── package.json
└── README.md
```

## 🔧 Available Scripts

```bash
# Start the server
npm start
```

## 🔐 Authentication

The API uses JWT tokens stored in HTTP-only cookies for authentication. Protected routes require a valid token.

**Token Details:**
- Stored in: HTTP-only cookie named `token`
- Expiration: 24 hours
- Required for: Cart operations (GET, POST, PATCH, DELETE)

## 🗄️ Database Schema

### User Model
```javascript
{
  username: String (unique),
  email: String (unique),
  password: String (hashed)
}
```

### Product Model
```javascript
{
  productId: String (unique),
  name: String,
  price: Number,
  category: String,
  image: String
}
```

### Cart Model
```javascript
{
  owner: String (userId or 'default'),
  items: [{
    productId: String,
    name: String,
    price: Number,
    qty: Number
  }]
}
```

## 🧪 Testing the API

You can test the API using:

### cURL Example
```bash
# Register a user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# Add item to cart
curl -X POST http://localhost:3000/api/cart \
  -H "Content-Type: application/json" \
  -b cookies.txt -c cookies.txt \
  -d '{"productId":"HHUhp","qty":2}'
```

### Postman/Thunder Client
1. Import the API endpoints from `API_README.md`
2. Set base URL: `http://localhost:3000/api`
3. Enable cookie support for authentication

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongosh

# If connection fails, check MongoDB service status
# Windows: services.msc → look for MongoDB
# Linux/Mac: sudo systemctl status mongod
```

### Port Already in Use
```bash
# Find process using port 3000
# Windows PowerShell:
netstat -ano | findstr :3000

# Kill the process:
taskkill /PID <PID> /F
```

### JWT Token Issues
- Clear browser cookies if authentication fails
- Check token expiration (24 hours)
- Ensure cookies are being sent with requests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**LalithKumar77**
- GitHub: [@LalithKumar77](https://github.com/LalithKumar77)

## 🙏 Acknowledgments

- Express.js for the web framework
- MongoDB for the database
- JWT for secure authentication
- Morgan for HTTP request logging

---

For frontend setup, see [Frontend README](../frontend/README.md)