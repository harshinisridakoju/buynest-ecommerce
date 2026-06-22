import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";

// Maps each order status to a badge color, reused on the details page too
export const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
};

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/orders/myorders");
        setOrders(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load order history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl px-4 py-10 mx-auto">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">My Orders</h1>
        <div className="space-y-4 animate-pulse">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 bg-white rounded-2xl shadow-sm" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl px-4 py-10 mx-auto">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">My Orders</h1>
        <div className="px-4 py-3 text-sm text-red-700 bg-red-100 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl px-4 py-10 mx-auto text-center">
        <h1 className="mb-4 text-3xl font-bold text-gray-800">My Orders</h1>
        <p className="mb-6 text-gray-500">
          You haven't placed any orders yet.
        </p>
        <Link
          to="/products"
          className="inline-block px-6 py-3 font-medium text-white rounded-lg bg-primary hover:bg-primaryDark transition"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl px-4 py-10 mx-auto">
      <h1 className="mb-6 text-3xl font-bold text-gray-800">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => {
          const itemCount = order.items.reduce(
            (sum, item) => sum + item.quantity,
            0
          );

          return (
            <Link
              key={order._id}
              to={`/orders/${order._id}`}
              className="flex flex-col gap-3 p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm text-gray-500">
                  Order #{order._id.slice(-8).toUpperCase()}
                </p>
                <p className="mt-1 text-sm text-gray-600">
                  Placed on{" "}
                  {new Date(order.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <p className="mt-1 text-sm text-gray-600">
                  {itemCount} item{itemCount !== 1 ? "s" : ""}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    statusStyles[order.orderStatus] ||
                    "bg-gray-100 text-gray-700"
                  }`}
                >
                  {order.orderStatus}
                </span>
                <span className="text-lg font-bold text-gray-900">
                  ${order.totalPrice.toFixed(2)}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
