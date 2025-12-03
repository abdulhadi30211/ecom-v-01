import { useQuery } from "react-query";
import api from "../utils/api";
import ProductCard from "../components/ProductCard";
import Layout from "../components/Layout";

export default function Home() {
  const { data, isLoading, isError } = useQuery("featuredProducts", async () => {
    const res = await api.get("/products?limit=8");
    return res.data;
  });

  if (isLoading) return <Layout><p>Loading featured products...</p></Layout>;
  if (isError) return <Layout><p>Failed to load featured products.</p></Layout>;

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Featured Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Layout>
  );
}
