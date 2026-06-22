import React, { createContext, useState, useContext, useEffect } from "react";
import api from "../api/axios.js";
import { useAuth } from "./AuthContext.jsx";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();

  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch the cart whenever the logged-in user changes (login/logout)
  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      // No user logged in — reset to an empty local cart
      setCart({ items: [] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const fetchCart = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/cart");
      setCart(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    setError("");
    try {
      const { data } = await api.post("/cart", { productId, quantity });
      setCart(data);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || "Failed to add to cart";
      setError(message);
      throw new Error(message);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    setError("");
    try {
      const { data } = await api.put(`/cart/${productId}`, { quantity });
      setCart(data);
      return data;
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to update quantity";
      setError(message);
      throw new Error(message);
    }
  };

  const removeFromCart = async (productId) => {
    setError("");
    try {
      const { data } = await api.delete(`/cart/${productId}`);
      setCart(data);
      return data;
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to remove item";
      setError(message);
      throw new Error(message);
    }
  };

  // Derived values, recalculated on every render from current cart state
  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotal = cart.items.reduce((sum, item) => {
    const price = item.product?.price ?? 0;
    return sum + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        cartCount,
        cartTotal,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
