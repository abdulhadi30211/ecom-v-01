import pool from "../config/db.js";

export async function getCartItems(cart_id) {
  const sql = `SELECT ci.*, p.title, p.price, p.images FROM cart_items ci
    JOIN products p ON ci.product_id = p.id
    WHERE ci.cart_id = ?`;
  const [rows] = await pool.execute(sql, [cart_id]);
  return rows.map((item) => ({
    ...item,
    images: JSON.parse(item.images || "[]"),
  }));
}

export async function addCartItem({ cart_id, product_id, quantity }) {
  // Check if item exists
  const checkSql = `SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ?`;
  const [existingRows] = await pool.execute(checkSql, [cart_id, product_id]);
  if (existingRows.length > 0) {
    // Update quantity
    const newQty = existingRows[0].quantity + quantity;
    const updateSql = `UPDATE cart_items SET quantity = ?, updated_at = NOW() WHERE id = ?`;
    await pool.execute(updateSql, [newQty, existingRows[0].id]);
    return { id: existingRows[0].id, cart_id, product_id, quantity: newQty };
  }
  // Insert new
  const insertSql = `INSERT INTO cart_items (cart_id, product_id, quantity, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())`;
  const [result] = await pool.execute(insertSql, [cart_id, product_id, quantity]);
  return { id: result.insertId, cart_id, product_id, quantity };
}

export async function updateCartItem({ cart_id, product_id, quantity }) {
  const sql = `UPDATE cart_items SET quantity = ?, updated_at = NOW() WHERE cart_id = ? AND product_id = ?`;
  const [result] = await pool.execute(sql, [quantity, cart_id, product_id]);
  return result.affectedRows === 1;
}

export async function removeCartItem(cart_id, product_id) {
  const sql = `DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?`;
  const [result] = await pool.execute(sql, [cart_id, product_id]);
  return result.affectedRows === 1;
}

export async function clearCart(cart_id) {
  const sql = `DELETE FROM cart_items WHERE cart_id = ?`;
  await pool.execute(sql, [cart_id]);
}
