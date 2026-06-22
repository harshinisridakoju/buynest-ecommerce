import React from "react";
import { Link } from "react-router-dom";

const socialIcons = [
  { label: "X", symbol: "𝕏" },
  { label: "Facebook", symbol: "f" },
  { label: "LinkedIn", symbol: "in" },
  { label: "Instagram", symbol: "ig" },
];

const Footer = () => {
  return (
    <footer className="mt-20 bg-gray-900 dark:bg-black text-gray-300">
      <div className="max-w-7xl px-6 py-14 mx-auto">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">

          {/* Brand column */}
          <div className="col-span-2">
            <h3 className="text-xl font-bold text-white font-display">
            BuyNest💕
            </h3>
            <p className="mt-3 text-sm text-gray-400 max-w-xs">
              Premium products, thoughtfully curated. Quality you can trust,
              shipped to your door.
            </p>
            <div className="flex gap-3 mt-5">
              {socialIcons.map((icon) => (
                <button
                  key={icon.label}
                  type="button"
                  aria-label={icon.label}
                  className="flex items-center justify-center w-9 h-9 text-sm font-medium rounded-full bg-white/10 hover:bg-primary transition-colors cursor-pointer"
                >
                  {icon.symbol}
                </button>
              ))}
            </div>
          </div>

          {/* Shop column */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/products"
                  className="hover:text-white transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-white transition-colors"
                >
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-white transition-colors"
                >
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Account column */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Account</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/dashboard"
                  className="hover:text-white transition-colors"
                >
                  My Account
                </Link>
              </li>
              <li>
                <Link
                  to="/orders"
                  className="hover:text-white transition-colors"
                >
                  Order History
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="hover:text-white transition-colors"
                >
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Support column */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Shipping Info
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Returns
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 mt-10 text-xs text-gray-500 border-t border-white/10 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} BuyNest💕. All rights reserved.
          </p>
          <p>Built as a portfolio demo project &mdash; not a real store.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
