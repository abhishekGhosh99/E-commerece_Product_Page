import CartItem from "./CartItem";

const Cart = ({ cart, increaseQuantity, decreaseQuantity, removeFromCart }) => {
  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <div className="bg-gray-100 p-6 rounded-2xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>

        <p className="text-gray-500 mt-1">{cart.length} items in your cart</p>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center shadow-md">
          <h2 className="text-2xl font-semibold text-gray-700">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add some products to get started.
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-5">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>

          <div className="bg-white mt-8 p-6 rounded-2xl shadow-md flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Amount</p>

              <h2 className="text-3xl font-bold text-black mt-1">
                ₹{totalPrice.toLocaleString()}
              </h2>
            </div>

            <button className="bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition cursor-pointer">
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
