import pool from "../config/db.js";

export const OrderStatus = {
  PENDING: "pending",
  PAID: "paid",
  SHIPPED: "shipped",
  COMPLETED: "completed",
  CANCELED: "canceled",
};

export async function createOrder({ user_id, total_price, status = OrderStatus.PENDING }) {
  const sql = `INSERT INTO orders (user_id, total_price, status, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())`;
  try {
    const [result] = await pool.execute(sql, [user_id, total_price, status]);
    return { id: result.insertId, user_id, total_price, status };
  } catch (error) {
    throw error;
  }
}

export async function getOrderById(id) {
  const sql = `SELECT * FROM orders WHERE id = ?`;
  const [rows] = await pool.execute(sql, [id]);
  return rows[0] || null;
}

export async function updateOrderStatus(id, status) {
  const sql = `UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?`;
  const [result] = await pool.execute(sql, [status, id]);
  return result.affectedRows === 1;
}

export async function getOrdersByUser(user_id) {
  const sql = `SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`;
  const [rows] = await pool.execute(sql, [user_id]);
  return rows;
}

export async function getAllOrders() {
  const sql = `SELECT * FROM orders ORDER BY created_at DESC`;
  const [rows] = await pool.execute(sql);
  return rows;
}
