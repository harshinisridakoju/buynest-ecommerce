import User from "../models/User.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

// @desc    Get dashboard analytics: totals + revenue-by-day + orders-by-status
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalProducts = await Product.countDocuments();

    const allOrders = await Order.find().select("totalPrice items orderStatus createdAt");

    const totalRevenue = allOrders.reduce(
      (sum, order) => sum + order.totalPrice,
      0
    );

    const productsSold = allOrders.reduce(
      (sum, order) =>
        sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
      0
    );

    // Orders grouped by status, for a pie/bar chart
    const ordersByStatus = ["Pending", "Processing", "Shipped", "Delivered"].map(
      (status) => ({
        status,
        count: allOrders.filter((o) => o.orderStatus === status).length,
      })
    );

    // Revenue grouped by day for the last 7 days, for a line/bar chart
    const today = new Date();
    const revenueByDay = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date(today);
      day.setDate(today.getDate() - i);
      const dayString = day.toISOString().slice(0, 10); // YYYY-MM-DD

      const dayRevenue = allOrders
        .filter(
          (o) => new Date(o.createdAt).toISOString().slice(0, 10) === dayString
        )
        .reduce((sum, o) => sum + o.totalPrice, 0);

      revenueByDay.push({ date: dayString, revenue: dayRevenue });
    }

    res.status(200).json({
      totalUsers,
      totalOrders,
      totalProducts,
      totalRevenue,
      productsSold,
      ordersByStatus,
      revenueByDay,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching stats" });
  }
};

// @desc    Get all orders (any user) for admin order management
// @route   GET /api/admin/orders
// @access  Private/Admin
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching orders" });
  }
};

// @desc    Get all users for admin customer management
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching users" });
  }
};
