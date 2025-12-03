import Layout from "../components/Layout";
import { useAuth } from "../components/AuthProvider";
import { useForm } from "react-hook-form";
import api from "../utils/api";
import { useState } from "react";

export default function Profile() {
  const { user } = useAuth();
  const { register, handleSubmit, setValue } = useForm();
  const [message, setMessage] = useState(null);

  React.useEffect(() => {
    if (user) {
      setValue("username", user.username);
      setValue("email", user.email);
    }
  }, [user, setValue]);

  const onSubmit = async (data) => {
    try {
      await api.put("/users/profile", data);
      setMessage("Profile updated successfully");
    } catch (e) {
      setMessage(e.response?.data?.message || "Update failed");
    }
  };

  if (!user) return <Layout><p>Loading...</p></Layout>;

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
        <div>
          <label className="block mb-1">Username</label>
          <input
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
          <label className="block mb-1">New Password (leave blank to keep current)</label>
          <input
            type="password"
            {...register("password")}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        {message && <p className="text-green-600">{message}</p>}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded"
        >
          Update Profile
        </button>
      </form>
    </Layout>
  );
}
