import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const StarRating = ({ rating, size = "text-base" }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={`${size} ${i < Math.round(rating) ? "text-amber-400" : "text-gray-300 dark:text-gray-600"}`}>★</span>
    ))}
    <span className="ml-1.5 text-sm text-gray-500 dark:text-gray-400">{rating?.toFixed(1)}</span>
  </div>
);

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        // fetch related products in same category
        const rel = await api.get("/products", { params: { category: data.category } });
        setRelated(rel.data.filter((p) => p._id !== id).slice(0, 4));
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load product.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) { navigate("/login"); return; }
    setAdding(true);
    setAdded(false);
    try {
      await addToCart(id, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    } catch (_) {}
    finally { setAdding(false); }
  };

  if (loading) {
    return (
      <div className="max-w-6xl px-4 py-10 mx-auto">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 animate-pulse">
          <div className="bg-gray-200 dark:bg-gray-700 rounded-2xl h-96" />
          <div className="space-y-4">
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl mt-6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-6xl px-4 py-10 mx-auto">
        <div className="px-4 py-3 text-sm text-red-700 bg-red-100 rounded-xl mb-4">{error || "Product not found."}</div>
        <Link to="/products" className="text-sm text-primary hover:underline">← Back to Products</Link>
      </div>
    );
  }

  const inStock = product.stock > 0;

  return (
    <div className="max-w-6xl px-4 py-10 mx-auto">
      <Link to="/products" className="inline-flex items-center gap-1 mb-6 text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {/* Image panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 shadow-premium-lg cursor-zoom-in"
          onClick={() => setZoomed((v) => !v)}
        >
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            style={{ minHeight: "380px" }}
            animate={{ scale: zoomed ? 1.15 : 1 }}
            transition={{ duration: 0.4 }}
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80";
            }}
          />
          <div className="absolute top-3 right-3 px-2.5 py-1 text-xs font-medium bg-black/40 text-white rounded-full backdrop-blur-xs">
            {zoomed ? "Click to zoom out" : "Click to zoom"}
          </div>
          {!inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl">
              <span className="px-4 py-2 text-sm font-bold text-white bg-gray-800 rounded-full">Out of Stock</span>
            </div>
          )}
        </motion.div>

        {/* Details panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            {product.category}
          </span>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white font-display">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mt-3">
            <StarRating rating={product.rating} size="text-lg" />
            <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
              {inStock ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>

          <p className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-5 text-gray-600 dark:text-gray-300 leading-relaxed">
            {product.description}
          </p>

          {/* Specs table */}
          <div className="mt-6 rounded-2xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5 divide-y divide-gray-100 dark:divide-white/10">
            {[
              { label: "Category", value: product.category },
              { label: "Availability", value: inStock ? `In Stock (${product.stock} units)` : "Out of Stock" },
              { label: "Rating", value: `${product.rating?.toFixed(1)} / 5.0` },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between px-4 py-3 text-sm">
                <span className="text-gray-500 dark:text-gray-400">{label}</span>
                <span className="font-medium text-gray-900 dark:text-white">{value}</span>
              </div>
            ))}
          </div>

          {/* Sticky add to cart panel */}
          {inStock && (
            <div className="mt-6 p-4 rounded-2xl border border-white/40 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xs shadow-premium">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 dark:border-white/20 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-2.5 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors font-bold"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-semibold text-gray-900 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="px-4 py-2.5 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors font-bold"
                  >
                    +
                  </button>
                </div>

                <motion.button
                  onClick={handleAddToCart}
                  disabled={adding}
                  whileTap={{ scale: 0.96 }}
                  className="flex-1 py-3 font-semibold text-white rounded-xl bg-gradient-to-r from-primary to-primaryDark hover:shadow-premium transition-shadow disabled:opacity-60"
                >
                  {adding ? "Adding..." : added ? "✓ Added to Cart!" : "Add to Cart"}
                </motion.button>
              </div>

              <Link
                to="/cart"
                className="flex items-center justify-center w-full mt-3 py-2.5 text-sm font-semibold text-primary border border-primary rounded-xl hover:bg-primary hover:text-white transition-colors"
              >
                View Cart
              </Link>
            </div>
          )}
        </motion.div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white font-display">
            Related Products
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((rel) => (
              <motion.div
                key={rel._id}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="overflow-hidden rounded-2xl border border-white/40 dark:border-white/10 bg-white/70 dark:bg-white/5 shadow-premium hover:shadow-premium-lg transition-shadow"
              >
                <Link to={`/products/${rel._id}`}>
                  <div className="overflow-hidden h-36 bg-gray-100 dark:bg-gray-800">
                    <motion.img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.07 }}
                      transition={{ duration: 0.3 }}
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80";
                      }}
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-gray-800 dark:text-white line-clamp-1">{rel.name}</p>
                    <p className="mt-1 text-sm font-bold text-primary">${rel.price.toFixed(2)}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
