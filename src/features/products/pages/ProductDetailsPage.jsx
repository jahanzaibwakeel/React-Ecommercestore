import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSingleProduct } from "../../../services/api";
import { useContext } from "react";
import { CartContext } from "../../../context/CartContext";

function ProductDetailsPage() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {

    const fetchProduct = async () => {
      const data = await getSingleProduct(id);
      setProduct(data);
      setLoading(false);
    };

    fetchProduct();

  }, [id]);

  if (loading) return <h1 className="text-center mt-10">Loading...</h1>;

  if (!product) return <h1 className="text-center mt-10">Product not found</h1>;

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-10">

      <img
        src={product.image}
        alt={product.title}
        className="h-96 object-contain"
      />

      <div>

        <h1 className="text-2xl font-bold">
          {product.title}
        </h1>

        <p className="text-gray-600 mt-4">
          {product.description}
        </p>

        <p className="text-2xl font-bold text-blue-600 mt-4">
          ${product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-6 bg-black text-white px-6 py-3 rounded"
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductDetailsPage;