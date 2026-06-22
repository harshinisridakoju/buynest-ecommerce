import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext.jsx";

const CartPage = () => {
  const { cart, loading, error, cartTotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [updatingId, setUpdatingId] = useState(null);

  const handleUpdateQuantity = async (productId, newQty, maxStock) => {
    if (newQty < 1) { await handleRemove(productId); return; }
    setUpdatingId(productId);
    try { await updateQuantity(productId, Math.min(newQty, maxStock)); }
    catch (_) {}
    finally { setUpdatingId(null); }
  };

  const handleRemove = async (productId) => {
    setUpdatingId(productId);
    try { await removeFromCart(productId); }
    catch (_) {}
    finally { setUpdatingId(null); }
  };

  if (loading) {
    return (
      <div className="max-w-4xl px-4 py-10 mx-auto">
        <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white font-display">Your Cart</h1>
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4 p-4 bg-white dark:bg-white/5 rounded-2xl shadow-sm">
              <div className="w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-xl" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl px-4 py-10 mx-auto">
        <div className="px-4 py-3 text-sm text-red-700 bg-red-100 rounded-xl">{error}</div>
      </div>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-4xl px-4 py-20 mx-auto text-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
          <div className="text-7xl mb-6">🛒</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Your cart is empty</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-8">Looks like you haven't added anything yet.</p>
          <Link
            to="/products"
            className="inline-block px-8 py-3 font-semibold text-white rounded-full bg-gradient-to-r from-primary to-primaryDark hover:shadow-premium transition-shadow"
          >
            Browse Products
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl px-4 py-10 mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-3xl font-bold text-gray-900 dark:text-white font-display"
      >
        Your Cart
        <span className="ml-3 text-lg font-normal text-gray-400">({cart.items.length} items)</span>
      </motion.h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {cart.items.map((item) => {
              const product = item.product;
              if (!product) return null;
              const isUpdating = updatingId === product._id;
              const lineTotal = product.price * item.quantity;

              return (
                <motion.div
                  key={product._id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-4 p-4 rounded-2xl border border-white/40 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xs shadow-premium"
                >
                  <Link to={`/products/${product._id}`} className="flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-xl bg-gray-100"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80";
                      }}
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${product._id}`}>
                      <p className="font-semibold text-gray-800 dark:text-white line-clamp-1 hover:text-primary transition-colors">
                        {product.name}
                      </p>
                    </Link>
                    <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">${product.price.toFixed(2)} each</p>

                    <div className="flex items-center gap-3 mt-3">
                      {/* Quantity controls */}
                      <div className="flex items-center border border-gray-200 dark:border-white/20 rounded-lg overflow-hidden">
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => handleUpdateQuantity(product._id, item.quantity - 1, product.stock)}
                          className="px-3 py-1.5 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 disabled:opacity-40 font-bold transition-colors"
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-sm font-semibold text-gray-900 dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => handleUpdateQuantity(product._id, item.quantity + 1, product.stock)}
                          className="px-3 py-1.5 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 disabled:opacity-40 font-bold transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => handleRemove(product._id)}
                        className="text-xs font-medium text-red-500 hover:text-red-700 disabled:opacity-50 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="flex-shrink-0 text-right">
                    <p className="font-bold text-gray-900 dark:text-white">${lineTotal.toFixed(2)}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Order summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="h-fit rounded-2xl border border-white/40 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xs shadow-premium p-6"
        >
          <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Order Summary</h2>

          <div className="space-y-2 text-sm">
            {cart.items.map((item) => item.product && (
              <div key={item.product._id} className="flex justify-between text-gray-600 dark:text-gray-300">
                <span className="line-clamp-1 flex-1 mr-2">{item.product.name} × {item.quantity}</span>
                <span>${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between pt-4 mt-4 border-t border-gray-100 dark:border-white/10 text-lg font-bold text-gray-900 dark:text-white">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/checkout")}
            className="w-full mt-5 py-3 font-semibold text-white rounded-xl bg-gradient-to-r from-primary to-primaryDark hover:shadow-premium transition-shadow"
          >
            Proceed to Checkout
          </motion.button>

          <Link
            to="/products"
            className="flex items-center justify-center w-full mt-3 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
          >
            ← Continue Shopping
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default CartPage;
