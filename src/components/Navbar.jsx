import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {

  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center">

      {/* Logo */}
      <Link
        to="/"
        className="text-xl font-bold text-blue-400"
      >
        MyStore
      </Link>

      {/* Navigation */}
      <div className="flex items-center gap-6">

        <Link
          to="/"
          className="hover:text-blue-400"
        >
          Products
        </Link>

        <Link
          to="/cart"
          className="relative hover:text-blue-400"
        >
          Cart 🛒

          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-2 py-1 rounded-full">
              {totalItems}
            </span>
          )}

        </Link>

      </div>

    </nav>
  );
}

export default Navbar;