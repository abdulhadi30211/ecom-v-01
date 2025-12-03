import {
  getCartByUserId,
} from "../models/cart.model.js";
import {
  getCartItems,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../models/cartItem.model.js";

export async function getCart(req, res, next) {
  try {
    const cart = await getCartByUserId(req.user.id);
    const items = await getCartItems(cart.id);
    res.json({ cartId: cart.id, items });
  } catch (error) {
    next(error);
  }
}

export async function addToCart(req, res, next) {
  try {
    const { product_id, quantity } = req.body;
    if (!product_id || !quantity || quantity < 1) {
      return res.status(400).json({ message: "product_id and quantity>0 required" });
    }
    const cart = await getCartByUserId(req.user.id);
    const item = await addCartItem({ cart_id: cart.id, product_id, quantity });
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
}

export async function updateCartItemQuantity(req, res, next) {
  try {
    const { product_id, quantity } = req.body;
    if (!product_id || quantity === undefined || quantity < 1) {
      return res.status(400).json({ message: "product_id and quantity>0 required" });
    }
    const cart = await getCartByUserId(req.user.id);
    const success = await updateCartItem({ cart_id: cart.id, product_id, quantity });
    if (!success) return res.status(400).json({ message: "Update failed" });
    res.json({ message: "Quantity updated" });
  } catch (error) {
    next(error);
  }
}

export async function removeFromCart(req, res, next) {
  try {
    const productId = req.params.productId;
    const cart = await getCartByUserId(req.user.id);
    const success = await removeCartItem(cart.id, productId);
    if (!success) return res.status(400).json({ message: "Remove failed" });
    res.json({ message: "Item removed" });
  } catch (error) {
    next(error);
  }
}

export async function clearCartItems(req, res, next) {
  try {
    const cart = await getCartByUserId(req.user.id);
    await clearCart(cart.id);
    res.json({ message: "Cart cleared" });
  } catch (error) {
    next(error);
  }
}
