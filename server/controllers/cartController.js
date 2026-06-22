import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

// @desc    Get the logged-in user's cart (creates an empty one if none exists)
// @route   GET /api/cart
// @access  Private
export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    res.status(200).json(cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching cart" });
  }
};

// @desc    Add a product to the cart (or increase quantity if already in cart)
// @route   POST /api/cart
// @access  Private
// @body    { productId, quantity }
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const qtyToAdd = Number(quantity) > 0 ? Number(quantity) : 1;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += qtyToAdd;
    } else {
      cart.items.push({ product: productId, quantity: qtyToAdd });
    }

    await cart.save();

    const populatedCart = await cart.populate("items.product");

    res.status(200).json(populatedCart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while adding to cart" });
  }
};

// @desc    Update the quantity of a specific item in the cart
// @route   PUT /api/cart/:productId
// @access  Private
// @body    { quantity }
export const updateCartItem = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (!quantity || Number(quantity) < 1) {
      return res
        .status(400)
        .json({ message: "Quantity must be at least 1" });
    }

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    item.quantity = Number(quantity);

    await cart.save();

    const populatedCart = await cart.populate("items.product");

    res.status(200).json(populatedCart);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Server error while updating cart item" });
  }
};

// @desc    Remove a specific item from the cart
// @route   DELETE /api/cart/:productId
// @access  Private
export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    const populatedCart = await cart.populate("items.product");

    res.status(200).json(populatedCart);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Server error while removing cart item" });
  }
};
