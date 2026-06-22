import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";
import PremiumProductCard from "../components/PremiumProductCard.jsx";
import {
  demoProducts,
  categories,
  testimonials,
  getFeatured,
  getTrending,
  getBestSellers,
} from "../data/products.js";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const SectionHeading = ({ eyebrow, title, subtitle }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeUp}
    transition={{ duration: 0.5 }}
    className="max-w-2xl mx-auto mb-10 text-center"
  >
    <span className="text-xs font-semibold tracking-widest text-primary uppercase">
      {eyebrow}
    </span>
    <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white font-display sm:text-4xl">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-3 text-gray-500 dark:text-gray-400">{subtitle}</p>
    )}
  </motion.div>
);

const ProductGrid = ({ products }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    variants={staggerContainer}
    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
  >
    {products.map((product) => (
      <motion.div key={product.id} variants={fadeUp} transition={{ duration: 0.4 }}>
        <PremiumProductCard
          product={product}
          onAddToCart={() => {}}
          onQuickView={() => {}}
        />
      </motion.div>
    ))}
  </motion.div>
);

const HomePage = () => {
  const { user } = useAuth();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <div className="overflow-hidden -mt-16">
      {/* ============ HERO ============ */}
      <section className="relative flex items-center min-h-screen px-6 overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-rose-500 bg-300% animate-gradient">
        {/* Floating decorative blobs */}
        <div className="absolute w-72 h-72 bg-white/10 rounded-full blur-3xl -top-10 -left-10 animate-float" />
        <div
          className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl bottom-0 right-0 animate-float"
          style={{ animationDelay: "1.5s" }}
        />

        <div className="relative z-10 grid w-full max-w-7xl grid-cols-1 gap-12 mx-auto lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wide text-white rounded-full bg-white/15 backdrop-blur-xs">
              ✨ New Season Collection
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-6xl font-display">
              Shop the Future of
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-pink-300">
                Premium Living
              </span>
            </h1>
            <p className="mt-6 text-lg text-white/80 max-w-md">
              Curated electronics, fashion, and lifestyle essentials —
              designed for people who expect more.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/products"
                className="px-7 py-3.5 font-semibold text-indigo-700 bg-white rounded-full shadow-premium-lg hover:scale-105 transition-transform"
              >
                Shop Now
              </Link>
              {!user && (
                <Link
                  to="/register"
                  className="px-7 py-3.5 font-semibold text-white border-2 border-white/40 rounded-full hover:bg-white/10 transition-colors"
                >
                  Create Account
                </Link>
              )}
            </div>

            {/* Stat counters */}
            <div className="grid grid-cols-3 gap-6 mt-12 max-w-sm">
              {[
                { value: "24+", label: "Products" },
                { value: "8", label: "Categories" },
                { value: "4.8★", label: "Avg Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Floating product cards */}
          <div className="relative hidden lg:block h-[420px]">
            {demoProducts.slice(0, 3).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="absolute w-56 overflow-hidden rounded-2xl shadow-premium-lg bg-white/90 backdrop-blur-xs animate-float"
                style={{
                  top: `${i * 110}px`,
                  left: i === 1 ? "180px" : i === 2 ? "60px" : "0px",
                  animationDelay: `${i * 0.8}s`,
                  zIndex: 3 - i,
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover w-full h-32"
                />
                <div className="p-3">
                  <p className="text-xs font-semibold text-gray-800 line-clamp-1">
                    {product.name}
                  </p>
                  <p className="mt-1 text-sm font-bold text-primary">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES SHOWCASE ============ */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Browse"
          title="Shop by Category"
          subtitle="Find exactly what you're looking for across our curated collections."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid grid-cols-2 gap-5 sm:grid-cols-4"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.04 }}
              className="relative h-36 overflow-hidden rounded-2xl cursor-pointer group"
            >
              <Link to="/products">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-3">
                  <span className="text-xl">{cat.icon}</span>
                  <p className="text-sm font-semibold text-white">{cat.name}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ============ FEATURED CAROUSEL ============ */}
      <section className="px-6 py-20 bg-white/50 dark:bg-white/5">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Handpicked"
            title="Featured Products"
            subtitle="Our editors' top picks this month."
          />
          <div className="flex gap-6 pb-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            {getFeatured().map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4 }}
                className="flex-shrink-0 w-72 snap-start"
              >
                <PremiumProductCard product={product} onAddToCart={() => {}} onQuickView={() => {}} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TRENDING ============ */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Hot Right Now"
          title="Trending Products"
          subtitle="What everyone's adding to their cart this week."
        />
        <ProductGrid products={getTrending()} />
      </section>

      {/* ============ BEST SELLERS ============ */}
      <section className="px-6 py-20 bg-white/50 dark:bg-white/5">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Customer Favorites"
            title="Best Sellers"
            subtitle="The products our customers can't stop buying."
          />
          <ProductGrid products={getBestSellers()} />
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Customers"
          subtitle="Don't just take our word for it."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="p-6 rounded-2xl border border-white/40 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xs shadow-premium"
            >
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="object-cover w-11 h-11 rounded-full"
                />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t.role}
                  </p>
                </div>
              </div>
              <div className="mb-2 text-amber-400">
                {"★".repeat(t.rating)}
                {"☆".repeat(5 - t.rating)}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                "{t.quote}"
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ============ NEWSLETTER ============ */}
      <section className="px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative max-w-4xl px-8 py-14 mx-auto overflow-hidden text-center rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-premium-lg"
        >
          <div className="absolute w-64 h-64 -translate-x-1/2 rounded-full -top-20 left-1/2 bg-white/10 blur-3xl" />
          <h2 className="relative text-3xl font-bold text-white font-display">
            Get 10% Off Your First Order
          </h2>
          <p className="relative max-w-md mx-auto mt-3 text-white/80">
            Subscribe to our newsletter for exclusive deals and new arrival
            alerts.
          </p>

          {subscribed ? (
            <p className="relative mt-6 font-semibold text-white">
              🎉 Thanks for subscribing!
            </p>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="relative flex flex-col gap-3 max-w-md mx-auto mt-6 sm:flex-row"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="px-6 py-3 font-semibold text-indigo-700 bg-white rounded-full hover:scale-105 transition-transform"
              >
                Subscribe
              </button>
            </form>
          )}
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
