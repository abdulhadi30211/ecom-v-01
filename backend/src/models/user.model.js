import pool from "../config/db.js";

export const UserRole = {
  USER: "user",
  SELLER: "seller",
  ADMIN: "admin",
};

export async function createUser({ username, email, password, role = UserRole.USER }) {
  const sql = "INSERT INTO users (username, email, password, role, created_at, updated_at) VALUES (?, ?, ?, ?, NOW(), NOW())";

  try {
    const [result] = await pool.execute(sql, [username, email, password, role]);
    return { id: result.insertId, username, email, role };
  } catch (error) {
    throw error;
  }
}

export async function findUserByEmail(email) {
  const sql = "SELECT * FROM users WHERE email = ?";
  const [rows] = await pool.execute(sql, [email]);
  return rows[0] || null;
}

export async function findUserById(id) {
  const sql = "SELECT id, username, email, role, created_at, updated_at FROM users WHERE id = ?";
  const [rows] = await pool.execute(sql, [id]);
  return rows[0] || null;
}

export async function updateUser(id, { username, email, password }) {
  let sql = "UPDATE users SET ";
  const params = [];
  if (username !== undefined) {
    sql += "username = ?, ";
    params.push(username);
  }
  if (email !== undefined) {
    sql += "email = ?, ";
    params.push(email);
  }
  if (password !== undefined) {
    sql += "password = ?, ";
    params.push(password);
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

export async function deleteUser(id) {
  const sql = "DELETE FROM users WHERE id = ?";
  const [result] = await pool.execute(sql, [id]);
  return result.affectedRows === 1;
}
