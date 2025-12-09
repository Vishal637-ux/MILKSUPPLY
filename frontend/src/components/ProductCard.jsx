import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  // Add to Cart (stay on page)
  const handleAddToCart = () => {
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    addToCart(product);
    alert("Product added to cart!");
  };

  // Buy Now (go to cart)
  const handleBuyNow = () => {
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    addToCart(product);
    navigate("/cart");
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
      <img
        src={product.image}
        alt={product.title}
        className="w-32 h-32 mx-auto object-cover rounded mb-4"
      />

      <h3 className="text-lg font-semibold text-center">{product.title}</h3>
      <p className="text-center text-gray-600 mt-2">₹{product.price}</p>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="w-full mt-4 bg-yellow-500 text-black py-2 rounded-lg hover:bg-yellow-600"
      >
        Add to Cart
      </button>

      {/* Buy Now Button */}
      <button
        onClick={handleBuyNow}
        className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
      >
        Buy Now
      </button>
    </div>
  );
};

export default ProductCard;
