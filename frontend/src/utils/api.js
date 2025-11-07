import axios from "axios";

const BASE_URL = 'http://localhost:3000/api';

// ============ USER AUTHENTICATION APIs ============

export async function registerUser(data) {
    try {
        const response = await axios.post(`${BASE_URL}/auth/register`, data);
        return response.data;
    } catch (error) {
        console.error("Error registering user:", error);
        throw error;
    }
}

export async function loginUser(data) {
    try {
        const response = await axios.post(`${BASE_URL}/auth/login`, data, { withCredentials: true });
        localStorage.setItem('User', JSON.stringify(response.data.user));
        localStorage.setItem('isSignedIn', 'true');
        return response.data;
    } catch (error) {
        console.error("Error logging in user:", error);
        throw error;
    }
}

export async function logoutUser() {
    try {
        const response = await axios.post(`${BASE_URL}/auth/logout`, {}, { withCredentials: true });
        localStorage.removeItem('User');
        localStorage.removeItem('isSignedIn');
        return response.data;
    } catch (error) {
        console.error("Error logging out user:", error);
        throw error;
    }
    
}

export function getCurrentUser() {
    const user = localStorage.getItem('User');
    return user ? JSON.parse(user) : null;
}

export function isUserSignedIn() {
    return localStorage.getItem('isSignedIn') === 'true';
}

// ============ PRODUCTS API ============

export async function fetchProducts() {
    try {
        const response = await axios.get(`${BASE_URL}/products`);
        return response.data;
    } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
    }
}

// ============ CART APIs ============

export async function addToCart(productId, qty = 1) {
    try {
        const response = await axios.post(`${BASE_URL}/cart`, {
            productId,
            qty
        },{withCredentials: true});
        console.log("Response from addToCart:", response);
        return response.data;
    } catch (error) {
        console.error("Error adding to cart:", error);
        throw error;
    }
}

export async function getCart() {
    try {
        const response = await axios.get(`${BASE_URL}/cart`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error fetching cart:", error);
        throw error;
    }
}

export async function removeFromCart(productId) {
    try {
        const response = await axios.delete(`${BASE_URL}/cart/${productId}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error removing from cart:", error);
        throw error;
    }
}

export async function updateCartItemQty(productId, action) {
    try {
        const response = await axios.patch(`${BASE_URL}/cart/${productId}`, { action }, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error updating cart item quantity:", error);
        throw error;
    }
}

export async function checkout(cartItems) {
    try {
        const response = await axios.post(`${BASE_URL}/cart/checkout`, {
            cartItems
        }, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error during checkout:", error);
        throw error;
    }
}
