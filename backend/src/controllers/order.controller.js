import {
  createOrder,
  getOrderById,
  updateOrderStatus,
  getOrdersByUser,
  getAllOrders,
  OrderStatus,
} from "../models/order.model.js";
import { createOrderItem, getOrderItemsByOrderId } from "../models/orderItem.model.js";
import { getCartByUserId } from "../models/cart.model.js";
import { getCartItems, clearCart } from "../models/cartItem.model.js";

export async function checkout(req, res, next) {
  try {
    const userId = req.user.id;
    const cart = await getCartByUserId(userId);
    const cartItems = await getCartItems(cart.id);
    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }
    // Calculate total price
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // For demo, simulate payment success
    const order = await createOrder({ user_id: userId, total_price: totalPrice, status: OrderStatus.PAID });

    // Create order items
    for (const item of cartItems) {
      await createOrderItem({
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price_at_purchase: item.price,
      });
    }
    // Clear cart
    await clearCart(cart.id);

    res.status(201).json({ orderId: order.id, message: "Order placed successfully" });
  } catch (error) {
    next(error);
  }
}

export async function listOrders(req, res, next) {
  try {
    let orders;
    if (req.user.role === "admin") {
      orders = await getAllOrders();
    } else {
      orders = await getOrdersByUser(req.user.id);
    }
    res.json(orders);
  } catch (error) {
    next(error);
  }
}

export async function getOrder(req, res, next) {
  try {
    const order = await getOrderById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Only owner or admin can view
    if (req.user.role !== "admin" && order.user_id !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const items = await getOrderItemsByOrderId(order.id);
    res.json({ order, items });
  } catch (error) {
    next(error);
  }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const { status } = req.body;
    if (!Object.values(OrderStatus).includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const success = await updateOrderStatus(req.params.id, status);
    if (!success) return res.status(400).json({ message: "Update failed" });
    res.json({ message: "Order status updated" });
  } catch (error) {
    next(error);
  }
}
