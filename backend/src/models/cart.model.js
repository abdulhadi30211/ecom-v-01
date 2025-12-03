import pool from "../config/db.js";

export async function getCartByUserId(user_id) {
  const sql = `SELECT * FROM carts WHERE user_id = ?`;
  const [rows] = await pool.execute(sql, [user_id]);
  if (rows.length > 0) return rows[0];
  // Create cart if doesn't exist
  const insertSql = `INSERT INTO carts (user_id, created_at, updated_at) VALUES (?, NOW(), NOW())`;
  const [result] = await pool.execute(insertSql, [user_id]);
  return { id: result.insertId, user_id };
}

export async function deleteCart(cart_id) {
  const sql = `DELETE FROM carts WHERE id = ?`;
  const [result] = await pool.execute(sql, [cart_id]);
  return result.affectedRows === 1;
}
