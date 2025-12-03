import { useForm } from "react-hook-form";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import { useCart } from "../hooks/useCart";
import api from "../utils/api";
import { useState } from "react";

export default function Checkout() {
  const { cart, isLoading, isError, clearCart } = useCart();
  const { register, handleSubmit } = useForm();
  const router = useRouter();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      await api.post("/orders/checkout", { shippingDetails: data });
      clearCart();
      router.push("/profile");
    } catch (e) {
      setError(e.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) return <Layout><p>Loading cart...</p></Layout>;
  if (isError) return <Layout><p>Failed to load cart.</p></Layout>;
  if (!cart || !cart.items || cart.items.length === 0) return <Layout><p>Your cart is empty.</p></Layout>;

  const totalPrice = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg space-y-4">
        <div>
          <label className="block mb-1">Full Name</label>
          <input
            {...register("fullName", { required: true })}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1">Address</label>
          <input
            {...register("address", { required: true })}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1">City</label>
          <input
            {...register("city", { required: true })}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1">Postal Code</label>
          <input
            {...register("postalCode", { required: true })}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1">Country</label>
          <input
            {...register("country", { required: true })}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        <p className="text-lg font-semibold">Total: ${totalPrice.toFixed(2)}</p>
        {error && <p className="text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded"
        >
          {loading ? "Processing..." : "Place Order"}
        </button>
      </form>
    </Layout>
  );
}
