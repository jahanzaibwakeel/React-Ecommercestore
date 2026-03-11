import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../../context/CartContext";

function CartPage() {

  const { cart, increaseQty, decreaseQty, removeFromCart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <h1 className="text-center mt-10">Your cart is empty</h1>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart
      </h1>

      {cart.map((item) => (

        <div
          key={item.id}
          className="flex items-center justify-between border-b py-4"
        >

          <div className="flex items-center gap-4">

            <img
              src={item.image}
              className="h-16"
            />

            <div>
              <h2 className="font-semibold">
                {item.title}
              </h2>

              <p className="text-gray-500">
                ${item.price}
              </p>
            </div>

          </div>

         

          <div className="flex items-center gap-3">

            <button
              onClick={() => decreaseQty(item.id)}
              className="px-3 py-1 bg-gray-200 rounded"
            >
              -
            </button>

            <span className="font-bold">
              {item.quantity}
            </span>

            <button
              onClick={() => increaseQty(item.id)}
              className="px-3 py-1 bg-gray-200 rounded"
            >
              +
            </button>

          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500"
          >
            Remove
          </button>

        </div>
      ))}

      <div className="text-right flex flex-col items-end gap-4 mt-6 ">

        <h2 className="text-2xl font-bold">
          Total: ${total.toFixed(2)}
         </h2>
        <Link
            to="/checkout"
            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 "
        >
            Proceed to Checkout
        </Link>
  
      </div>

    </div>
  );
}

export default CartPage;