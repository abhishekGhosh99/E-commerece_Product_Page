import React, { useState } from "react";
import { Toaster } from "react-hot-toast";
import "./App.css";
import Navbar from "./components/Navbar";
import products from "./data/products";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const App = () => {
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState("shop");

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Increase Quantity
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  };

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  // Remove Item
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const goToCartPage = () => setCurrentPage("cart");
  const goToShopPage = () => setCurrentPage("shop");

  return (
    <>
      <Toaster position="top-right" />

      <div className="min-h-screen bg-[#d9b99b]">
        <Navbar cart={cart} onCartClick={goToCartPage} />

        <div className="p-8">
          {currentPage === "shop" ? (
            <ProductList products={products} addToCart={addToCart} />
          ) : (
            <div>
              <button
                type="button"
                onClick={goToShopPage}
                className="mb-6 bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition"
              >
                Continue Shopping
              </button>

              <Cart
                cart={cart}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeFromCart={removeFromCart}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default App;
