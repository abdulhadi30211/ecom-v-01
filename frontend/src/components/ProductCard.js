import Link from "next/link";

export default function ProductCard({ product }) {
  const imageUrl = product.images && product.images.length > 0 ? product.images[0] : "https://picsum.photos/300/200";

  return (
    <div className="border rounded shadow hover:shadow-lg transition p-3">
      <Link href={`/products/${product.id}`}>
        <a>
          <img
            className="w-full h-48 object-cover rounded"
            src={imageUrl}
            alt={product.title}
            loading="lazy"
          />
          <h3 className="mt-2 font-semibold">{product.title}</h3>
          <p className="text-blue-600 font-bold">${product.price.toFixed(2)}</p>
        </a>
      </Link>
    </div>
  );
}
