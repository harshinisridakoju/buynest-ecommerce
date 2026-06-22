import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import api from "../api/axios.js";

const CheckoutPage = () => {
  const { cart, cartTotal, fetchCart } = useCart();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });

  const [step, setStep] = useState(1); // 1 = shipping, 2 = payment, 3 = review
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value,
    });
  };

  const isShippingComplete = Object.values(shippingAddress).every(
    (val) => val.trim() !== ""
  );

  const handlePlaceOrder = async () => {
    setError("");
    setPlacing(true);
    try {
      const { data } = await api.post("/orders", { shippingAddress });
      await fetchCart(); // refresh cart state (now empty, per backend clearing it)
      navigate(`/orders/${data._id}`, { state: { justPlaced: true } });
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to place order. Please try again."
      );
    } finally {
      setPlacing(false);
    }
  };

  // Guard: nothing to check out
  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-3xl px-4 py-10 mx-auto text-center">
        <h1 className="mb-4 text-3xl font-bold text-gray-800">Checkout</h1>
        <p className="mb-6 text-gray-500">
          Your cart is empty — add some products before checking out.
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
    <div className="max-w-5xl px-4 py-10 mx-auto">
      <h1 className="mb-8 text-3xl font-bold text-gray-800">Checkout</h1>

      {/* Step progress indicator */}
      <div className="flex items-center gap-2 mb-8">
        {["Shipping", "Payment", "Review"].map((label, i) => {
          const stepNum = i + 1;
          const isActive = step === stepNum;
          const isComplete = step > stepNum;
          return (
            <React.Fragment key={label}>
              <div className="flex items-center gap-2">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                    isActive
                      ? "bg-primary text-white"
                      : isComplete
                      ? "bg-green-500 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {isComplete ? "✓" : stepNum}
                </div>
                <span
                  className={`text-sm font-medium ${
                    isActive ? "text-gray-800" : "text-gray-400"
                  }`}
                >
                  {label}
                </span>
              </div>
              {stepNum < 3 && (
                <div className="flex-1 h-px bg-gray-200 mx-2" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {error && (
        <div className="px-4 py-3 mb-6 text-sm text-red-700 bg-red-100 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main step content */}
        <div className="lg:col-span-2">
          {/* Step 1: Shipping */}
          {step === 1 && (
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-800">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="fullName"
                  value={shippingAddress.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="px-4 py-2 border border-gray-300 rounded-lg sm:col-span-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  name="address"
                  value={shippingAddress.address}
                  onChange={handleChange}
                  placeholder="Street Address"
                  className="px-4 py-2 border border-gray-300 rounded-lg sm:col-span-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleChange}
                  placeholder="City"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  name="postalCode"
                  value={shippingAddress.postalCode}
                  onChange={handleChange}
                  placeholder="Postal Code"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  name="country"
                  value={shippingAddress.country}
                  onChange={handleChange}
                  placeholder="Country"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  name="phone"
                  value={shippingAddress.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                onClick={() => setStep(2)}
                disabled={!isShippingComplete}
                className="w-full py-3 mt-6 font-medium text-white rounded-lg bg-primary hover:bg-primaryDark transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {/* Step 2: Mock Payment */}
          {step === 2 && (
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-800">
                Payment Details
              </h2>
              <p className="mb-4 text-sm text-gray-500">
                This is a demo checkout — no real payment is processed and no
                card data is collected or stored.
              </p>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Card Number (demo only)"
                  defaultValue="4242 4242 4242 4242"
                  disabled
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-400"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    defaultValue="12/34"
                    disabled
                    className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="CVC"
                    defaultValue="123"
                    disabled
                    className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-400"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 font-medium text-white rounded-lg bg-primary hover:bg-primaryDark transition"
                >
                  Continue to Review
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review & Place Order */}
          {step === 3 && (
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-800">
                Review Your Order
              </h2>

              <div className="mb-4">
                <h3 className="mb-1 text-sm font-medium text-gray-500">
                  Shipping to
                </h3>
                <p className="text-gray-800">
                  {shippingAddress.fullName}
                  <br />
                  {shippingAddress.address}, {shippingAddress.city}
                  <br />
                  {shippingAddress.postalCode}, {shippingAddress.country}
                  <br />
                  {shippingAddress.phone}
                </p>
              </div>

              <div className="space-y-3">
                {cart.items.map((item) => (
                  <div
                    key={item.product._id}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-gray-600">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-medium text-gray-800">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(2)}
                  disabled={placing}
                  className="flex-1 py-3 font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={placing}
                  className="flex-1 py-3 font-medium text-white rounded-lg bg-primary hover:bg-primaryDark transition disabled:opacity-50"
                >
                  {placing ? "Placing Order..." : "Place Order"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar — always visible */}
        <div className="p-6 bg-white rounded-2xl shadow-sm h-fit">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            Order Summary
          </h2>
          <div className="space-y-2 text-sm">
            {cart.items.map((item) => (
              <div
                key={item.product._id}
                className="flex justify-between text-gray-600"
              >
                <span className="line-clamp-1">
                  {item.product.name} × {item.quantity}
                </span>
                <span>${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between pt-4 mt-4 text-base font-bold text-gray-900 border-t border-gray-200">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
