import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLink = "text-sm font-medium transition-colors duration-200 hover:text-primary dark:hover:text-primaryLight";
  const activeLink = (path) =>
    location.pathname === path
      ? "text-primary dark:text-primaryLight"
      : "text-gray-700 dark:text-gray-200";

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-premium border-b border-white/20 dark:border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-xl font-extrabold font-display bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
          >
            BuyNest💕
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className={`${navLink} ${activeLink("/")}`}>Home</Link>
            <Link to="/products" className={`${navLink} ${activeLink("/products")}`}>Products</Link>

            {user && (
              <>
                <Link to="/orders" className={`${navLink} ${activeLink("/orders")}`}>My Orders</Link>
                <Link to="/dashboard" className={`${navLink} ${activeLink("/dashboard")}`}>Account</Link>
                <Link to="/cart" className={`relative ${navLink} ${activeLink("/cart")}`}>
                  <span>Cart</span>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2.5 -right-4 flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-accent rounded-full"
                    >
                      {cartCount > 99 ? "99+" : cartCount}
                    </motion.span>
                  )}
                </Link>
              </>
            )}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Dark mode toggle */}
            <button
              onClick={toggleTheme}
              type="button"
              aria-label="Toggle dark mode"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-lg"
            >
              {isDark ? "☀️" : "🌙"}
            </button>

            {user ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-primary to-primaryDark hover:shadow-premium transition-shadow"
              >
                Logout
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-primary to-primaryDark hover:shadow-premium transition-shadow"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile: dark toggle + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              type="button"
              aria-label="Toggle dark mode"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-lg"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              type="button"
              aria-label="Toggle menu"
              className="w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-gray-100 dark:bg-gray-800"
            >
              <span className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              <Link to="/" className={`${navLink} ${activeLink("/")}`}>Home</Link>
              <Link to="/products" className={`${navLink} ${activeLink("/products")}`}>Products</Link>
              {user && (
                <>
                  <Link to="/orders" className={`${navLink} ${activeLink("/orders")}`}>My Orders</Link>
                  <Link to="/cart" className={`${navLink} ${activeLink("/cart")}`}>
                    Cart {cartCount > 0 && `(${cartCount})`}
                  </Link>
                  <Link to="/dashboard" className={`${navLink} ${activeLink("/dashboard")}`}>Account</Link>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2.5 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-primary to-primaryDark"
                  >
                    Logout
                  </button>
                </>
              )}
              {!user && (
                <div className="flex gap-2">
                  <Link to="/login" className="flex-1 py-2.5 text-sm font-semibold text-center border border-primary text-primary rounded-full">Login</Link>
                  <Link to="/register" className="flex-1 py-2.5 text-sm font-semibold text-center text-white rounded-full bg-gradient-to-r from-primary to-primaryDark">Sign Up</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
