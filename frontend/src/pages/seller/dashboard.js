import Layout from "../../components/Layout";
import { useAuth } from "../../components/AuthProvider";
import { useQuery } from "react-query";
import api from "../../utils/api";
import ProductCard from "../../components/ProductCard";

export default function SellerDashboard() {
  const { user } = useAuth();

  const { data: products, isLoading, isError } = useQuery(
    "sellerProducts",
    async () => {
      if (!user) return [];
      const res = await api.get(`/products?sellerId=${user.id}`);
      return res.data;
    },
    { enabled: !!user }
  );

  if (!user) return <Layout><p>Loading...</p></Layout>;
  if (user.role !== "seller" && user.role !== "admin") {
    return <Layout><p>Unauthorized</p></Layout>;
  }

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Seller Dashboard</h1>
      {isLoading && <p>Loading your products...</p>}
      {isError && <p>Failed to load products.</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <a
        href="/products/new"
        className="inline-block mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded"
      >
        Add New Product
      </a>
    </Layout>
  );
}
