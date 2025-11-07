# MockE-ComCart 🛒

A full-stack e-commerce shopping cart application with user authentication, product catalog, and complete cart management functionality.

## 🎥 Demo Video

Watch the complete application demo: **[MockE-ComCart Demo](https://youtu.be/0mwRG7dgvag)**

## 📋 Overview

MockE-ComCart is a modern e-commerce application that demonstrates a complete shopping cart system with user authentication, product browsing, cart management, and checkout functionality. Built with the MERN stack (MongoDB, Express, React, Node.js), it showcases best practices in full-stack development.

## ✨ Features

### User Features
- 🔐 **User Authentication** - Secure registration and login with JWT
- 🛍️ **Product Catalog** - Browse products with beautiful card layouts
- 🛒 **Shopping Cart** - Add, update quantities, and remove items
- 💳 **Checkout System** - Complete checkout with receipt generation
- 📱 **Responsive Design** - Seamless experience on all devices
- 🔔 **Real-time Notifications** - Toast notifications for user actions

### Technical Features
- 🔒 **Secure Authentication** - JWT tokens with HTTP-only cookies
- 🗄️ **MongoDB Database** - Persistent data storage
- 🌐 **RESTful API** - Clean and well-documented API
- ⚡ **Fast Development** - Vite for lightning-fast frontend builds
- 🎨 **Modern UI/UX** - Custom CSS with smooth animations

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Next-generation frontend tooling
- **Axios** - HTTP client for API calls
- **React Toastify** - Beautiful toast notifications
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Secure authentication tokens
- **bcryptjs** - Password hashing

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/LalithKumar77/Mock_Ecom.git
   cd Mock_Ecom
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm start
   ```
   Backend will run on `http://localhost:3000`

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

4. **Start MongoDB**
   ```bash
   # Windows
   net start MongoDB
   
   # Linux/Mac
   sudo systemctl start mongod
   ```

## 📖 Documentation

- **[Backend README](./backend/README.md)** - Backend setup and API documentation
- **[Frontend README](./frontend/README.md)** - Frontend setup and component documentation
- **[API Documentation](./backend/API_README.md)** - Complete API reference
- **[API Integration Guide](./frontend/API_INTEGRATION.md)** - Frontend API integration

## 🗂️ Project Structure

```
MockE-ComCart/
├── backend/                 # Backend Node.js application
│   ├── controllers/        # Route controllers
│   ├── db/                 # Database configuration
│   ├── middlewares/        # Custom middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── utils/              # Utility functions
│   └── server.js           # Entry point
│
├── frontend/               # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # Context providers
│   │   ├── utils/         # API utilities
│   │   └── assets/        # Static assets
│   └── public/            # Public files
│
└── README.md              # This file
```

## 🎯 Usage

1. **Register an Account**
   - Navigate to the registration page
   - Fill in username, email, and password
   - Click "Register"

2. **Browse Products**
   - View all available products on the products page
   - Each product shows name, price, and category

3. **Add to Cart**
   - Click "Add to Cart" on any product
   - Cart count updates in the navbar

4. **Manage Cart**
   - View cart items with quantities and totals
   - Increment/decrement quantities with +/- buttons
   - Remove items with the "Remove" button

5. **Checkout**
   - Fill in customer information (name and email)
   - Click "Proceed to Checkout"
   - View receipt in the modal
   - Cart clears automatically after checkout

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get all products

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:id` - Update item quantity
- `DELETE /api/cart/:id` - Remove item from cart
- `POST /api/cart/checkout` - Checkout cart

## 🧪 Testing

### Manual Testing
1. Start both backend and frontend servers
2. Open browser to `http://localhost:5173`
3. Test all features: register, login, browse, add to cart, checkout

### API Testing
Use tools like Postman, Thunder Client, or cURL:
```bash
# Example: Get all products
curl http://localhost:3000/api/products

# Example: Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

## 🐛 Troubleshooting

### Backend Issues
- **MongoDB connection fails**: Ensure MongoDB is running
- **Port 3000 in use**: Kill the process or change the port
- **JWT errors**: Clear cookies and re-login

### Frontend Issues
- **CORS errors**: Check backend CORS configuration
- **API connection fails**: Verify backend is running on port 3000
- **Build errors**: Clear `node_modules` and reinstall

See individual README files for more detailed troubleshooting.

## 🎨 Screenshots

> **Note**: See the [demo video](https://youtu.be/0mwRG7dgvag) for a complete visual walkthrough of the application.

## 🚀 Deployment

### Backend Deployment
- Deploy to platforms like Heroku, Railway, or AWS
- Set environment variables for production
- Use MongoDB Atlas for cloud database

### Frontend Deployment
- Deploy to Vercel, Netlify, or AWS S3
- Update API base URL to production backend
- Configure CORS on backend for production domain

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**LalithKumar77**
- GitHub: [@LalithKumar77](https://github.com/LalithKumar77)
- Project Link: [https://github.com/LalithKumar77/Mock_Ecom](https://github.com/LalithKumar77/Mock_Ecom)

## 🙏 Acknowledgments

- React and Vite teams for amazing tools
- MongoDB for the robust database
- Express.js for the web framework
- All open-source contributors

## 📞 Support

If you have any questions or run into issues:
- Open an issue on GitHub
- Check the documentation in respective README files
- Watch the [demo video](https://youtu.be/0mwRG7dgvag) for guidance

---

⭐ **Star this repository if you find it helpful!**
