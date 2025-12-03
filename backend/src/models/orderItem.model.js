import pool from "../config/db.js";

export async function createOrderItem({ order_id, product_id, quantity, price_at_purchase }) {
  const sql = `INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)`;
  try {
    const [result] = await pool.execute(sql, [order_id, product_id, quantity, price_at_purchase]);
    return { id: result.insertId, order_id, product_id, quantity, price_at_purchase };
  } catch (error) {
    throw error;
  }
}

export async function getOrderItemsByOrderId(order_id) {
  const sql = `SELECT * FROM order_items WHERE order_id = ?`;
  const [rows] = await pool.execute(sql, [order_id]);
  return rows;
}
