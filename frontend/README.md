# MockE-ComCart Frontend

A modern, responsive e-commerce shopping cart application built with React and Vite.

## 🎥 Demo Video

Check out the live demo of the application: [MockE-ComCart Demo](https://youtu.be/0mwRG7dgvag)

## 📋 Features

- **User Authentication**: Register, login, and logout functionality
- **Product Catalog**: Browse products with beautiful card layouts
- **Shopping Cart**: Add, remove, and update item quantities
- **Real-time Updates**: Cart count updates across the application
- **Checkout System**: Complete checkout with receipt generation
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Toast Notifications**: User-friendly feedback for all actions
- **Protected Routes**: Secure cart operations with authentication

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with custom styles
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **Routing**: React Router DOM (via context)
- **State Management**: React Context API

## 📦 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- npm or yarn package manager
- Backend server running (see [Backend README](../backend/README.md))

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/LalithKumar77/Mock_Ecom.git
cd Mock_Ecom/frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API Endpoint

The frontend is configured to connect to the backend at `http://localhost:3000/api`.

If your backend runs on a different port, update the `BASE_URL` in `src/utils/api.js`:

```javascript
const BASE_URL = 'http://localhost:YOUR_PORT/api';
```

### 4. Start the Development Server

```bash
npm run dev
```

The application will open at `http://localhost:5173` (or the next available port).

## 📁 Project Structure

```
frontend/
├── public/                # Static assets
├── src/
│   ├── assets/           # Images and media files
│   ├── components/       # React components
│   │   ├── Cart.jsx
│   │   ├── Cart.css
│   │   ├── CheckoutModal.jsx
│   │   ├── CheckoutModal.css
│   │   ├── LandingPage.jsx
│   │   ├── LandingPage.css
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── ProductCard.jsx
│   │   ├── ProductCard.css
│   │   ├── Products.jsx
│   │   ├── Products.css
│   │   ├── Register.jsx
│   │   └── Register.css
│   ├── context/          # Context providers
│   │   └── CartContext.jsx
│   ├── utils/            # Utility functions
│   │   └── api.js
│   ├── App.jsx           # Main application component
│   ├── App.css
│   ├── main.jsx          # Application entry point
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎨 Key Components

### LandingPage
The home page with hero section and call-to-action buttons.

### Products
Displays all available products in a grid layout with "Add to Cart" functionality.

### Cart
Shows cart items with quantity controls, removal options, and checkout form.

### Navbar
Navigation bar with cart count badge and user authentication status.

### Login/Register
Authentication forms for user access.

### CheckoutModal
Receipt display modal after successful checkout.

## 🔐 Authentication Flow

1. **Register**: Create a new account with username, email, and password
2. **Login**: Authenticate and receive JWT token (stored in HTTP-only cookie)
3. **Protected Actions**: Cart operations require authentication
4. **Logout**: Clear session and redirect to login

## 🛒 Cart Features

### Add to Cart
- Click "Add to Cart" on any product
- Items automatically sync with backend
- Cart count updates in navbar

### Update Quantity
- Click `+` to increment quantity
- Click `-` to decrement quantity (minimum: 1)
- Changes sync immediately with backend

### Remove Items
- Click "Remove" button on any cart item
- Item deleted from backend and UI updates

### Checkout
1. Fill in customer information (name and email)
2. Click "Proceed to Checkout"
3. View receipt in modal
4. Cart automatically clears after successful checkout

## 🎨 Styling

The application uses custom CSS with:
- **Color Scheme**: Purple/Indigo primary color (#667eea)
- **Typography**: Clean, modern fonts
- **Animations**: Smooth transitions and hover effects
- **Responsive Design**: Mobile-first approach
- **Card-based Layout**: Clean, organized interface

## 🌐 API Integration

The frontend communicates with the backend through `src/utils/api.js`:

### Authentication APIs
- `registerUser(data)` - Register new user
- `loginUser(data)` - Login user
- `logoutUser()` - Logout user
- `getCurrentUser()` - Get current user from localStorage
- `isUserSignedIn()` - Check authentication status

### Product APIs
- `fetchProducts()` - Get all products

### Cart APIs
- `addToCart(productId, qty)` - Add item to cart
- `getCart()` - Get user's cart
- `updateCartItemQty(productId, action)` - Update quantity (increment/decrement)
- `removeFromCart(productId)` - Remove item from cart
- `checkout(cartItems)` - Process checkout

## 🧪 Testing the Application

### 1. Start Backend Server
```bash
cd backend
npm start
```

### 2. Start Frontend Server
```bash
cd frontend
npm run dev
```

### 3. Test Features
1. Register a new account
2. Browse products
3. Add items to cart
4. Update quantities
5. Remove items
6. Complete checkout

## 🐛 Troubleshooting

### CORS Issues
If you encounter CORS errors:
- Ensure backend CORS is configured for `http://localhost:5173`
- Check backend `server.js` for CORS settings

### API Connection Issues
```bash
# Verify backend is running
curl http://localhost:3000/api/products

# Check browser console for network errors
# Open DevTools → Network tab
```

### Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install

# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Authentication Issues
- Clear browser cookies
- Check localStorage for user data
- Verify backend JWT configuration

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Future Enhancements

- [ ] Product search and filtering
- [ ] Product categories
- [ ] User profile page
- [ ] Order history
- [ ] Payment gateway integration
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Dark mode toggle

## 🏗️ Building for Production

```bash
# Create production build
npm run build

# Files will be in ./dist directory
# Deploy to your hosting service (Vercel, Netlify, etc.)
```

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

- React team for the amazing framework
- Vite for blazing-fast build tool
- Unsplash for placeholder images
- React Toastify for beautiful notifications

---

For backend setup, see [Backend README](../backend/README.md)

For API documentation, see [API Integration Guide](./API_INTEGRATION.md)
