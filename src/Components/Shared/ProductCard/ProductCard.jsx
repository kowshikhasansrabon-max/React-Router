import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="rounded-2xl bg-white shadow-md hover:shadow-lg p-6 text-center transition">
      <img
        src={product.image}
        alt={product.title}
        className="w-32 h-32 mx-auto object-contain mb-4"
      />
      <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
      <p className="text-gray-500 text-sm mb-4 line-clamp-2">
        {product.description}
      </p>
      <Link
        to={`/product/${product.id}`}
        className="inline-block bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-xl transition">
        Shop Now →
      </Link>
    </div>
  );
}

export default ProductCard;
