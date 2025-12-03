import { useForm } from "react-hook-form";
import { useRouter } from "next/router";
import { useAuth } from "../../components/AuthProvider";
import Layout from "../../components/Layout";
import { useState } from "react";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const router = useRouter();
  const [error, setError] = useState(null);

  async function onSubmit(data) {
    try {
      await login(data.email, data.password);
      router.push("/");
    } catch (e) {
      setError(e.response?.data?.message || "Login failed");
    }
  }

  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-4">Login</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1">Password</label>
          <input
            type="password"
            {...register("password", { required: true })}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        {error && <p className="text-red-600">{error}</p>}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </Layout>
  );
}
