import { useContext, useState } from "react";
import { CartContext } from "../../../context/CartContext";
import toast from "react-hot-toast";

function CheckoutPage() {

  const { cart } = useContext(CartContext);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [card, setCard] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleOrder = () => {

    if (!name || !address || !card) {
      toast.error("Please fill all fields");
      return;
    }

    toast.success("Order placed successfully!");

  };

  if (cart.length === 0) {
    return <h1 className="text-center mt-10">Cart is empty</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-10">

    

      <div>

        <h1 className="text-3xl font-bold mb-6">
          Checkout
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="border p-3 w-full mb-4 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Shipping Address"
          className="border p-3 w-full mb-4 rounded"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          type="text"
          placeholder="Card Number"
          className="border p-3 w-full mb-4 rounded"
          value={card}
          onChange={(e) => setCard(e.target.value)}
        />

        <button
          onClick={handleOrder}
          className="bg-green-500 text-white px-6 py-3 rounded w-full hover:bg-green-600"
        >
          Place Order
        </button>

      </div>

      

      <div className="bg-gray-50 p-6 rounded-xl shadow">

        <h2 className="text-2xl font-bold mb-4">
          Order Summary
        </h2>

        {cart.map((item) => (

          <div
            key={item.id}
            className="flex justify-between mb-3"
          >

            <span>
              {item.title} × {item.quantity}
            </span>

            <span>
              ${(item.price * item.quantity).toFixed(2)}
            </span>

          </div>

        ))}

        <hr className="my-4"/>

        <h2 className="text-xl font-bold flex justify-between">

          <span>Total</span>
          <span>${total.toFixed(2)}</span>

        </h2>

      </div>

    </div>
  );
}

export default CheckoutPage;