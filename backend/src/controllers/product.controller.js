import {
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
} from "../models/product.model.js";

export async function listProducts(req, res, next) {
  try {
    const { category, minPrice, maxPrice, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const products = await searchProducts({
      category,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      search,
      limit: parseInt(limit, 10),
      offset: parseInt(offset, 10),
    });

    res.json(products);
  } catch (error) {
    next(error);
  }
}

export async function getProduct(req, res, next) {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const { title, description, price, stock, category, images } = req.body;
    if (!title || !price || !stock) {
      return res.status(400).json({ message: "Title, price, and stock are required" });
    }
    const seller_id = req.user.id;

    const product = await createProduct({
      seller_id,
      title,
      description: description || "",
      price: parseFloat(price),
      stock: parseInt(stock, 10),
      category: category || "",
      images: Array.isArray(images) ? images : [],
    });
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Check ownership or admin
    if (req.user.role !== "admin" && product.seller_id !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const { title, description, price, stock, category, images } = req.body;

    const success = await updateProduct(req.params.id, {
      title,
      description,
      price: price !== undefined ? parseFloat(price) : undefined,
      stock: stock !== undefined ? parseInt(stock, 10) : undefined,
      category,
      images,
    });

    if (!success) return res.status(400).json({ message: "Update failed" });

    const updatedProduct = await getProductById(req.params.id);
    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (req.user.role !== "admin" && product.seller_id !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const success = await deleteProduct(req.params.id);
    if (!success) return res.status(400).json({ message: "Delete failed" });

    res.json({ message: "Product deleted" });
  } catch (error) {
    next(error);
  }
}
