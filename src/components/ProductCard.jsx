import React from "react";
import toast from "react-hot-toast";

const ProductCard = ({ product, addToCart }) => {
  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition-all duration-300">
      <div className="w-full h-64 bg-white p-4 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
        />
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div className="flex flex-col px-2 py-1 gap-2">
          <h2 className="text-md font-semibold text-gray-800">
            {product.title}
          </h2>

          <p className="text-md text-black font-bold">₹{product.price}</p>

          <button
            className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition-all duration-300 cursor-pointer"
            onClick={handleAddToCart}
            type="button"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
