import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App";
import CartProvider from "./context/CartContext";
import "./index.css";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <CartProvider>
      <App />
      <Toaster position="top-right" reverseOrder={false} />
    </CartProvider>

  </React.StrictMode>
);