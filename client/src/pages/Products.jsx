import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const categories = [
  "All", "Electronics", "Fashion", "Books",
  "Home", "Accessories", "Beauty", "Fitness", "Gaming",
];

const SkeletonCard = () => (
  <div className="overflow-hidden bg-white dark:bg-white/5 rounded-2xl shadow-sm animate-pulse">
    <div className="bg-gray-200 dark:bg-gray-700 h-52 w-full" />
    <div className="p-4 space-y-3">
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
      <div className="h-9 bg-gray-200 dark:bg-gray-700 rounded-xl" />
    </div>
  </div>
);

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <span
        key={i}
        className={`text-sm ${i < Math.round(rating) ? "text-amber-400" : "text-gray-300 dark:text-gray-600"}`}
      >
        ★
      </span>
    ))}
    <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
      {rating?.toFixed(1)}
    </span>
  </div>
);

const ProductCard = ({ product, onAddToCart, addingId }) => {
  const [quickView, setQuickView] = useState(false);

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="group relative overflow-hidden rounded-2xl border border-white/40 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur-xs shadow-premium hover:shadow-premium-lg"
      >
        {/* Stock badge */}
        {product.stock === 0 && (
          <span className="absolute z-10 top-3 left-3 px-2.5 py-1 text-[11px] font-semibold rounded-full bg-gray-800 text-white">
            Out of Stock
          </span>
        )}
        {product.stock > 0 && product.stock <= 10 && (
          <span className="absolute z-10 top-3 left-3 px-2.5 py-1 text-[11px] font-semibold rounded-full bg-amber-500 text-white">
            Only {product.stock} left
          </span>
        )}

        {/* Image */}
        <Link to={`/products/${product._id}`}>
          <div className="relative overflow-hidden h-52 bg-gray-100 dark:bg-gray-800">
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.4 }}
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80";
              }}
            />
            {/* Quick view overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/25 transition-colors duration-300">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setQuickView(true);
                }}
                className="px-4 py-2 text-sm font-semibold text-gray-900 bg-white rounded-full opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
              >
                Quick View
              </button>
            </div>
          </div>
        </Link>

        {/* Content */}
        <div className="p-4">
          <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
            {product.category}
          </span>
          <Link to={`/products/${product._id}`}>
            <h2 className="mt-1 font-semibold text-gray-900 dark:text-white line-clamp-1 hover:text-primary transition-colors">
              {product.name}
            </h2>
          </Link>
          <StarRating rating={product.rating} />
          <div className="flex items-center justify-between mt-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={(e) => onAddToCart(e, product._id)}
            disabled={addingId === product._id || product.stock === 0}
            className="w-full mt-3 py-2.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-primary to-primaryDark hover:shadow-premium transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.stock === 0
              ? "Out of Stock"
              : addingId === product._id
              ? "Added ✓"
              : "Add to Cart"}
          </motion.button>
        </div>
      </motion.div>

      {/* Quick view modal */}
      <AnimatePresence>
        {quickView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
            onClick={() => setQuickView(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-premium-lg overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <span className="text-xs font-semibold text-primary uppercase">{product.category}</span>
                <h3 className="mt-1 text-lg font-bold text-gray-900 dark:text-white">{product.name}</h3>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{product.description}</p>
                <StarRating rating={product.rating} />
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
                  <Link
                    to={`/products/${product._id}`}
                    onClick={() => setQuickView(false)}
                    className="px-4 py-2 text-sm font-semibold text-primary border border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Products = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [addingId, setAddingId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm.trim()), 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const params = {};
        if (debouncedSearch) params.keyword = debouncedSearch;
        if (selectedCategory !== "All") params.category = selectedCategory;
        const { data } = await api.get("/products", { params });
        setProducts(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load products.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [debouncedSearch, selectedCategory]);

  const handleAddToCart = async (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { navigate("/login"); return; }
    setAddingId(productId);
    try {
      await addToCart(productId, 1);
    } catch (_) {}
    finally {
      setTimeout(() => setAddingId(null), 900);
    }
  };

  return (
    <div className="max-w-7xl px-4 py-10 mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
          All Products
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          {products.length} product{products.length !== 1 ? "s" : ""} found
        </p>
      </motion.div>

      {/* Search + filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-col gap-3 mb-8 sm:flex-row"
      >
        <div className="relative flex-1 max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary sm:w-52"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "All" ? "All Categories" : cat}
            </option>
          ))}
        </select>
      </motion.div>

      {/* Loading skeletons */}
      {loading && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="px-4 py-3 text-sm text-red-700 bg-red-100 rounded-xl">{error}</div>
      )}

      {/* Empty */}
      {!loading && !error && products.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-4xl mb-3">🛍️</p>
          <p className="text-gray-500 dark:text-gray-400">
            No products found
            {debouncedSearch ? ` for "${debouncedSearch}"` : ""}
            {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}.
          </p>
        </div>
      )}

      {/* Grid */}
      {!loading && !error && products.length > 0 && (
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence>
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={handleAddToCart}
                addingId={addingId}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default Products;
