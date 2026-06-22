import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import api from "../api/axios.js";
import { statusStyles } from "./OrderHistoryPage.jsx";

const STATUS_STEPS = ["Pending", "Processing", "Shipped", "Delivered"];

const OrderDetailsPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const justPlaced = location.state?.justPlaced;

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load order details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-3xl px-4 py-10 mx-auto animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-6" />
        <div className="h-40 bg-white rounded-2xl shadow-sm mb-4" />
        <div className="h-40 bg-white rounded-2xl shadow-sm" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl px-4 py-10 mx-auto">
        <div className="px-4 py-3 text-sm text-red-700 bg-red-100 rounded-lg">
          {error}
        </div>
        <Link
          to="/orders"
          className="inline-block mt-4 text-sm font-medium text-primary hover:underline"
        >
          ← Back to My Orders
        </Link>
      </div>
    );
  }

  if (!order) return null;

  const currentStepIndex = STATUS_STEPS.indexOf(order.orderStatus);

  return (
    <div className="max-w-3xl px-4 py-10 mx-auto">
      {justPlaced && (
        <div className="px-4 py-3 mb-6 text-sm text-green-700 bg-green-100 rounded-lg">
          🎉 Your order has been placed successfully!
        </div>
      )}

      <Link
        to="/orders"
        className="inline-block mb-6 text-sm font-medium text-gray-500 hover:text-primary"
      >
        ← Back to My Orders
      </Link>

      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-gray-800">
          Order #{order._id.slice(-8).toUpperCase()}
        </h1>
        <span
          className={`px-3 py-1 text-xs font-medium rounded-full ${
            statusStyles[order.orderStatus] || "bg-gray-100 text-gray-700"
          }`}
        >
          {order.orderStatus}
        </span>
      </div>
      <p className="mb-8 text-sm text-gray-500">
        Placed on{" "}
        {new Date(order.createdAt).toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      {/* Status timeline */}
      <div className="p-6 mb-6 bg-white rounded-2xl shadow-sm">
        <h2 className="mb-6 text-lg font-semibold text-gray-800">
          Order Status
        </h2>
        <div className="flex items-center">
          {STATUS_STEPS.map((stepLabel, i) => {
            const isComplete = i <= currentStepIndex;
            const isLast = i === STATUS_STEPS.length - 1;

            return (
              <React.Fragment key={stepLabel}>
                <div className="flex flex-col items-center">
                  <div
                    className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-bold transition-colors duration-500 ${
                      isComplete
                        ? "bg-primary text-white"
                        : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {isComplete ? "✓" : i + 1}
                  </div>
                  <span
                    className={`mt-2 text-xs font-medium text-center ${
                      isComplete ? "text-gray-800" : "text-gray-400"
                    }`}
                  >
                    {stepLabel}
                  </span>
                </div>
                {!isLast && (
                  <div
                    className={`flex-1 h-1 mx-2 mb-5 rounded transition-colors duration-500 ${
                      i < currentStepIndex ? "bg-primary" : "bg-gray-200"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Shipping address */}
      <div className="p-6 mb-6 bg-white rounded-2xl shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-gray-800">
          Shipping Address
        </h2>
        <p className="text-gray-600">
          {order.shippingAddress.fullName}
          <br />
          {order.shippingAddress.address}, {order.shippingAddress.city}
          <br />
          {order.shippingAddress.postalCode}, {order.shippingAddress.country}
          <br />
          {order.shippingAddress.phone}
        </p>
      </div>

      {/* Items + total */}
      <div className="p-6 bg-white rounded-2xl shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-800">Items</h2>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div
              key={item.product}
              className="flex items-center gap-4 pb-4 border-b border-gray-100 last:border-b-0 last:pb-0"
            >
              <div className="flex-shrink-0 w-16 h-16 overflow-hidden bg-gray-100 rounded-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 line-clamp-1">
                  {item.name}
                </p>
                <p className="text-sm text-gray-500">
                  ${item.price.toFixed(2)} × {item.quantity}
                </p>
              </div>
              <span className="font-semibold text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-between pt-4 mt-4 text-lg font-bold text-gray-900 border-t border-gray-200">
          <span>Total</span>
          <span>${order.totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
