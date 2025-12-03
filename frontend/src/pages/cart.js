import Layout from "../components/Layout";
import { useCart } from "../hooks/useCart";
import { useState } from "react";

export default function Cart() {
  const { cart, isLoading, isError, updateItem, removeItem, clearCart } = useCart();
  const [updatingId, setUpdatingId] = useState(null);

  if (isLoading) return <Layout><p>Loading cart...</p></Layout>;
  if (isError) return <Layout><p>Failed to load cart.</p></Layout>;

  const totalPrice = cart?.items?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  const handleQuantityChange = (product_id, qty) => {
    if (qty < 1) return;
    setUpdatingId(product_id);
    updateItem({ product_id, quantity: qty });
    setTimeout(() => setUpdatingId(null), 500);
  };

  const handleRemove = (product_id) => {
    setUpdatingId(product_id);
    removeItem(product_id);
    setTimeout(() => setUpdatingId(null), 500);
  };

  const handleClear = () => {
    clearCart();
  };

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {!cart?.items || cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="text-left p-3">Product</th>
                <th className="text-left p-3">Price</th>
                <th className="text-left p-3">Quantity</th>
                <th className="text-left p-3">Total</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map((item) => (
                <tr key={item.id} className="border-b border-gray-200">
                  <td className="p-3 flex items-center space-x-3">
                    <img
                      src={item.images && item.images.length > 0 ? item.images[0] : "https://picsum.photos/60/60"}
                      alt={item.title}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <span>{item.title}</span>
                  </td>
                  <td className="p-3">${item.price.toFixed(2)}</td>
                  <td className="p-3">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.product_id, parseInt(e.target.value, 10) || 1)}
                      disabled={updatingId === item.product_id}
                      className="w-16 border border-gray-300 rounded px-2 py-1"
                    />
                  </td>
                  <td className="p-3">${(item.price * item.quantity).toFixed(2)}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleRemove(item.product_id)}
                      disabled={updatingId === item.product_id}
                      className="text-red-600 hover:text-red-800"
                      aria-label={`Remove ${item.title} from cart`}
                    >
                      &times;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 flex justify-between items-center">
            <button
              onClick={handleClear}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
            >
              Clear Cart
            </button>
            <div className="text-xl font-semibold">Total: ${totalPrice.toFixed(2)}</div>
            <a
              href="/checkout"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded"
            >
              Checkout
            </a>
          </div>
        </>
      )}
    </Layout>
  );
}
