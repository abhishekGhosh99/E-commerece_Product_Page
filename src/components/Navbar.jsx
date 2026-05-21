import { FaShoppingCart } from "react-icons/fa";

const Navbar = ({ cart, onCartClick }) => {
  const totalItems = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <nav className="w-full bg-[#faf0e6] shadow-md px-8 py-4 flex items-center justify-between sticky top-0 z-50">
      <div>
        <h1 className="text-2xl font-bold text-black">ShopEasy</h1>
      </div>

      <button
        type="button"
        onClick={onCartClick}
        className="relative cursor-pointer focus:outline-none"
        aria-label="View shopping cart"
      >
        <FaShoppingCart className="text-2xl text-black" />

        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-semibold">
          {totalItems}
        </span>
      </button>
    </nav>
  );
};

export default Navbar;
