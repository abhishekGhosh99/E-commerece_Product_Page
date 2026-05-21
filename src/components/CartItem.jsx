import { FaTrash } from "react-icons/fa";

const CartItem = ({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}) => {
  return (
    <div className="flex gap-4 bg-white p-4 ronded-2xl shadow-md">
      <div className="w-28 h-28 bg-gray-100 rounded-xl overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">{item.title}</h2>

          <p className="text-xl font-bold mt-2 text-black">
            ₹{item.price.toLocaleString()}
          </p>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={() => decreaseQuantity(item.id)}
            className="w-9 h-9 bg-gray-200 rounded-lg text-xl hover:bg-gray-300 transition cursor-pointer"
          >
            -
          </button>

          <span className="text-lg font-semibold">{item.quantity}</span>

          <button
            onClick={() => increaseQuantity(item.id)}
            className="w-9 h-9 bg-gray-200 rounded-lg text-xl hover:bg-gray-300 transition cursor-pointer"
          >
            +
          </button>

          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-auto text-red-500 hover:text-red-700 transition cursor-pointer"
          >
            <FaTrash size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
