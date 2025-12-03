import { useRouter } from "next/router";
import { useQuery } from "react-query";
import api from "../../utils/api";
import Layout from "../../components/Layout";
import { useCart } from "../../hooks/useCart";
import { useState } from "react";

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);

  const { data: product, isLoading, isError } = useQuery(
    ["product", id],
    async () => {
      if (!id) return null;
      const res = await api.get(`/products/${id}`);
      return res.data;
    },
    { enabled: !!id }
  );

  const handleAddToCart = () => {
    if (quantity < 1) {
      setError("Quantity must be at least 1");
      return;
    }
    try {
      addItem({ product_id: product.id, quantity });
      setError(null);
      alert("Added to cart");
    } catch {
      setError("Failed to add to cart");
    }
  };

  if (isLoading) return <Layout><p>Loading product...</p></Layout>;
  if (isError || !product) return <Layout><p>Product not found</p></Layout>;

  return (
    <Layout>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-shrink-0 w-full md:w-1/2">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-auto rounded"
            />
          ) : (
            <img
              src="https://picsum.photos/600/400"
              alt="Placeholder"
              className="w-full h-auto rounded"
            />
          )}
        </div>
        <div className="flex-grow">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="mt-2 text-gray-700">{product.description}</p>
          <p className="mt-4 text-2xl font-semibold text-blue-600">${product.price.toFixed(2)}</p>
          <p className="mt-1 text-gray-600">Stock: {product.stock}</p>
          <div className="mt-4 flex items-center space-x-4">
            <label htmlFor="quantity" className="block font-medium">
              Quantity:
            </label>
            <input
              id="quantity"
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value, 10) || 1)))}
              className="w-20 border border-gray-300 rounded px-2 py-1"
            />
          </div>
          {error && <p className="text-red-600 mt-2">{error}</p>}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`mt-6 px-6 py-3 rounded text-white font-semibold ${
              product.stock === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Layout>
  );
}
