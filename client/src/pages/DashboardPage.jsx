import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import api from "../api/axios.js";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4 },
  }),
};

const GlassCard = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-white/40 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xs shadow-premium p-6 ${className}`}>
    {children}
  </div>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const { cart, cartCount, cartTotal } = useCart();
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/myorders");
        setOrders(data.slice(0, 3)); // show last 3 orders
      } catch (_) {}
      finally {
        setOrdersLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const statusColors = {
    Pending: "bg-yellow-100 text-yellow-700",
    Processing: "bg-blue-100 text-blue-700",
    Shipped: "bg-purple-100 text-purple-700",
    Delivered: "bg-green-100 text-green-700",
  };

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, { month: "long", year: "numeric" })
    : "Recently";

  return (
    <div className="max-w-5xl px-4 py-10 mx-auto">
      {/* Welcome header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Here's what's happening with your account.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Profile card */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="md:col-span-1"
        >
          <GlassCard className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl text-white font-bold shadow-premium">
              {user?.name?.[0]?.toUpperCase() ?? "U"}
            </div>
            <h2 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">
              {user?.name}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
            <span className="mt-2 px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
              Member since {memberSince}
            </span>

            <div className="mt-6 w-full space-y-2">
              <Link
                to="/orders"
                className="flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors"
              >
                <span>📦 My Orders</span>
                <span className="text-primary font-bold">{orders.length > 0 ? orders.length + "+" : "0"}</span>
              </Link>
              <Link
                to="/cart"
                className="flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors"
              >
                <span>🛒 My Cart</span>
                <span className="text-primary font-bold">{cartCount} items</span>
              </Link>
              <Link
                to="/products"
                className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-primary to-primaryDark hover:shadow-premium transition-shadow"
              >
                Shop Now →
              </Link>
            </div>
          </GlassCard>
        </motion.div>

        {/* Right column */}
        <div className="md:col-span-2 space-y-6">
          {/* Cart summary */}
          <motion.div custom={1} initial="hidden" animate="visible" variants={fadeUp}>
            <GlassCard>
              <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
                🛒 Cart Summary
              </h3>
              {cartCount === 0 ? (
                <div className="text-center py-6">
                  <p className="text-gray-400 text-sm mb-3">Your cart is empty</p>
                  <Link
                    to="/products"
                    className="px-5 py-2 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-primary to-primaryDark"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <>
                  <div className="space-y-3 max-h-48 overflow-y-auto">
                    {cart.items.map((item) => (
                      <div key={item.product?._id} className="flex items-center gap-3">
                        <img
                          src={item.product?.image}
                          alt={item.product?.name}
                          className="w-12 h-12 object-cover rounded-lg bg-gray-100"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 dark:text-gray-200 line-clamp-1">
                            {item.product?.name}
                          </p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          ${(item.product?.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100 dark:border-white/10">
                    <span className="font-semibold text-gray-900 dark:text-white">Total</span>
                    <span className="font-bold text-lg text-gray-900 dark:text-white">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <Link
                    to="/checkout"
                    className="flex items-center justify-center w-full mt-3 py-2.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-primary to-primaryDark hover:shadow-premium transition-shadow"
                  >
                    Proceed to Checkout →
                  </Link>
                </>
              )}
            </GlassCard>
          </motion.div>

          {/* Recent orders */}
          <motion.div custom={2} initial="hidden" animate="visible" variants={fadeUp}>
            <GlassCard>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  📦 Recent Orders
                </h3>
                <Link to="/orders" className="text-xs text-primary hover:underline">
                  View all →
                </Link>
              </div>

              {ordersLoading ? (
                <div className="space-y-3 animate-pulse">
                  {[1, 2].map((i) => (
                    <div key={i} className="h-14 bg-gray-100 dark:bg-white/5 rounded-xl" />
                  ))}
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-gray-400 text-sm mb-3">No orders yet</p>
                  <Link
                    to="/products"
                    className="px-5 py-2 text-sm font-semibold text-primary border border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <Link
                      key={order._id}
                      to={`/orders/${order._id}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-primary/5 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                          #{order._id.slice(-8).toUpperCase()}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString(undefined, {
                            day: "numeric", month: "short", year: "numeric",
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-full ${
                            statusColors[order.orderStatus] || "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {order.orderStatus}
                        </span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          ${order.totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
