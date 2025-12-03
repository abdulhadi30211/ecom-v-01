import { useForm } from "react-hook-form";
import { useRouter } from "next/router";
import api from "../../utils/api";
import Layout from "../../components/Layout";
import { useState } from "react";

export default function Register() {
  const { register, handleSubmit } = useForm();
  const router = useRouter();
  const [error, setError] = useState(null);

  async function onSubmit(data) {
    try {
      await api.post("/auth/register", {
        username: data.username,
        email: data.email,
        password: data.password,
      });
      router.push("/auth/login");
    } catch (e) {
      setError(e.response?.data?.message || "Registration failed");
    }
  }

  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-4">Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
        <div>
          <label className="block mb-1">Username</label>
          <input
            type="text"
            {...register("username", { required: true })}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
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
            {...register("password", { required: true, minLength: 6 })}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        {error && <p className="text-red-600">{error}</p>}
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Register
        </button>
      </form>
    </Layout>
  );
}
