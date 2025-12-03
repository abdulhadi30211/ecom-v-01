import { findUserById, updateUser } from "../models/user.model.js";

export async function getProfile(req, res, next) {
  try {
    const user = await findUserById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    next(error);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const { username, email, password } = req.body;
    const updatedFields = {};
    if (username) updatedFields.username = username;
    if (email) updatedFields.email = email;
    if (password) updatedFields.password = password;

    const success = await updateUser(req.user.id, updatedFields);
    if (!success) {
      return res.status(400).json({ message: "Update failed" });
    }
    const updatedUser = await findUserById(req.user.id);
    res.json(updatedUser);
  } catch (error) {
    next(error);
  }
}

export async function getUserById(req, res, next) {
  try {
    const user = await findUserById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    next(error);
  }
}
