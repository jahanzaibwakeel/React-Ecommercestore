import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  return (
    <div className="group bg-white border rounded-2xl p-4 shadow-md hover:shadow-xl transition duration-300 relative">


      <span className="absolute top-3 left-3 bg-blue-500 text-white text-xs px-2 py-1 rounded">
        {product.category}
      </span>

      <div className="h-48 flex items-center justify-center overflow-hidden">

        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain group-hover:scale-110 transition duration-300"
        />

      </div>

      <h2 className="mt-4 font-semibold text-gray-800 line-clamp-2">
        {product.title}
      </h2>

      <div className="flex items-center mt-2 text-yellow-500 text-sm">

        {"★".repeat(Math.round(product.rating?.rate || 4))}
        {"☆".repeat(5 - Math.round(product.rating?.rate || 4))}

        <span className="text-gray-500 ml-2 text-xs">
          ({product.rating?.count || 0})
        </span>

      </div>

      <p className="text-lg font-bold text-blue-600 mt-2">
        ${product.price}
      </p>

      <div className="flex gap-2 mt-4">

        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white py-2 rounded-lg hover:opacity-90 transition"
        >
          Add
        </button>

        <Link
          to={`/product/${product.id}`}
          className="flex-1 text-center border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
        >
          View
        </Link>

      </div>

    </div>
  );
}

export default ProductCard;