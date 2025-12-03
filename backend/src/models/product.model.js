import pool from "../config/db.js";

export async function createProduct({ seller_id, title, description, price, stock, category, images }) {
  const sql = `INSERT INTO products 
    (seller_id, title, description, price, stock, category, images, created_at, updated_at) 
    VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`;
  const imagesJson = JSON.stringify(images || []);
  try {
    const [result] = await pool.execute(sql, [seller_id, title, description, price, stock, category, imagesJson]);
    return { id: result.insertId, seller_id, title, description, price, stock, category, images };
  } catch (error) {
    throw error;
  }
}

export async function getProductById(id) {
  const sql = "SELECT * FROM products WHERE id = ?";
  const [rows] = await pool.execute(sql, [id]);
  if (!rows[0]) return null;
  const product = rows[0];
  product.images = JSON.parse(product.images || "[]");
  return product;
}

export async function updateProduct(id, { title, description, price, stock, category, images }) {
  let sql = "UPDATE products SET ";
  const params = [];
  if (title !== undefined) {
    sql += "title = ?, ";
    params.push(title);
  }
  if (description !== undefined) {
    sql += "description = ?, ";
    params.push(description);
  }
  if (price !== undefined) {
    sql += "price = ?, ";
    params.push(price);
  }
  if (stock !== undefined) {
    sql += "stock = ?, ";
    params.push(stock);
  }
  if (category !== undefined) {
    sql += "category = ?, ";
    params.push(category);
  }
  if (images !== undefined) {
    sql += "images = ?, ";
    params.push(JSON.stringify(images));
  }
  sql += "updated_at = NOW() WHERE id = ?";
  params.push(id);

  try {
    const [result] = await pool.execute(sql, params);
    return result.affectedRows === 1;
  } catch (error) {
    throw error;
  }
}

export async function deleteProduct(id) {
  const sql = "DELETE FROM products WHERE id = ?";
  const [result] = await pool.execute(sql, [id]);
  return result.affectedRows === 1;
}

export async function searchProducts({ category, minPrice, maxPrice, search, limit = 20, offset = 0 }) {
  let sql = "SELECT * FROM products WHERE 1=1 ";
  const params = [];
  if (category) {
    sql += "AND category = ? ";
    params.push(category);
  }
  if (minPrice !== undefined) {
    sql += "AND price >= ? ";
    params.push(minPrice);
  }
  if (maxPrice !== undefined) {
    sql += "AND price <= ? ";
    params.push(maxPrice);
  }
  if (search) {
    sql += "AND (title LIKE ? OR description LIKE ?) ";
    params.push(`%${search}%`, `%${search}%`);
  }
  sql += "ORDER BY created_at DESC LIMIT ? OFFSET ?";
  params.push(limit, offset);

  const [rows] = await pool.execute(sql, params);
  return rows.map((p) => ({ ...p, images: JSON.parse(p.images || "[]") }));
}
