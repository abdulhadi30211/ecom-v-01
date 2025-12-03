import { useState } from "react";
import { useQuery } from "react-query";
import api from "../../utils/api";
import ProductCard from "../../components/ProductCard";
import Layout from "../../components/Layout";

export default function ProductList() {
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
    search: "",
    page: 1,
  });

  const { data, isLoading, isError } = useQuery(
    ["products", filters],
    async () => {
      const params = new URLSearchParams();
      if (filters.category) params.append("category", filters.category);
      if (filters.minPrice) params.append("minPrice", filters.minPrice);
      if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
      if (filters.search) params.append("search", filters.search);
      params.append("page", filters.page);
      params.append("limit", 12);

      const res = await api.get(`/products?${params.toString()}`);
      return res.data;
    },
    { keepPreviousData: true }
  );

  const onInputChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value, page: 1 }));
  };

  const onPageChange = (newPage) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
  };

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <div className="mb-6 flex flex-wrap gap-4">
        <input
          name="search"
          value={filters.search}
          onChange={onInputChange}
          placeholder="Search..."
          className="border border-gray-300 rounded px-3 py-2 flex-grow min-w-[200px]"
        />
        <input
          name="category"
          value={filters.category}
          onChange={onInputChange}
          placeholder="Category"
          className="border border-gray-300 rounded px-3 py-2 min-w-[150px]"
        />
        <input
          name="minPrice"
          type="number"
          min="0"
          value={filters.minPrice}
          onChange={onInputChange}
          placeholder="Min Price"
          className="border border-gray-300 rounded px-3 py-2 w-28"
        />
        <input
          name="maxPrice"
          type="number"
          min="0"
          value={filters.maxPrice}
          onChange={onInputChange}
          placeholder="Max Price"
          className="border border-gray-300 rounded px-3 py-2 w-28"
        />
      </div>
      {isLoading && <p>Loading products...</p>}
      {isError && <p>Failed to load products.</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {data?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-6 flex justify-center space-x-4">
        <button
          disabled={filters.page <= 1}
          onClick={() => onPageChange(filters.page - 1)}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-4 py-2">{filters.page}</span>
        <button
          disabled={!data || data.length < 12}
          onClick={() => onPageChange(filters.page + 1)}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </Layout>
  );
}
