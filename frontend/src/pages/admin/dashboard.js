import Layout from "../../components/Layout";
import { useAuth } from "../../components/AuthProvider";

export default function AdminDashboard() {
  const { user } = useAuth();

  if (!user) return <Layout><p>Loading...</p></Layout>;
  if (user.role !== "admin") return <Layout><p>Unauthorized</p></Layout>;

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <ul className="list-disc ml-6 space-y-2">
        <li>
          <a href="/admin/users" className="text-blue-600 hover:underline">
            Manage Users
          </a>
        </li>
        <li>
          <a href="/admin/products" className="text-blue-600 hover:underline">
            Manage Products
          </a>
        </li>
        <li>
          <a href="/admin/orders" className="text-blue-600 hover:underline">
            Manage Orders
          </a>
        </li>
      </ul>
    </Layout>
  );
}
