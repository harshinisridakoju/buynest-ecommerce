import React, { useState } from "react";
import { motion } from "framer-motion";

const badgeStyles = {
  "Best Seller": "bg-amber-500 text-white",
  New: "bg-emerald-500 text-white",
  Sale: "bg-accent text-white",
  Trending: "bg-primary text-white",
};

const PremiumProductCard = ({ product, onQuickView, onAddToCart }) => {
  const [adding, setAdding] = useState(false);

  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    onAddToCart?.(product);
    setTimeout(() => setAdding(false), 900);
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative overflow-hidden rounded-2xl border border-white/40 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xs shadow-premium hover:shadow-premium-lg transition-shadow duration-300"
    >
      {/* Badge */}
      {product.badge && (
        <span
          className={`absolute z-10 top-3 left-3 px-2.5 py-1 text-[11px] font-semibold rounded-full ${
            badgeStyles[product.badge] || "bg-gray-700 text-white"
          }`}
        >
          {product.badge}
        </span>
      )}

      {/* Discount badge */}
      {discountPercent && (
        <span className="absolute z-10 top-3 right-3 px-2.5 py-1 text-[11px] font-bold rounded-full bg-rose-600 text-white">
          -{discountPercent}%
        </span>
      )}

      {/* Image with zoom + Quick View overlay */}
      <div className="relative overflow-hidden h-56">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors duration-300">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView?.(product);
            }}
            className="px-4 py-2 text-sm font-semibold text-gray-900 bg-white rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <span className="text-[11px] font-medium text-primary uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="mt-1 font-semibold text-gray-900 dark:text-white line-clamp-1">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mt-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={
                i < Math.round(product.rating)
                  ? "text-amber-400"
                  : "text-gray-300 dark:text-gray-600"
              }
            >
              ★
            </span>
          ))}
          <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
            ({product.reviews})
          </span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <motion.button
          onClick={handleAddToCart}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-3 py-2.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-primary to-primaryDark hover:shadow-premium transition-shadow"
        >
          {adding ? "Added ✓" : "Add to Cart"}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PremiumProductCard;
