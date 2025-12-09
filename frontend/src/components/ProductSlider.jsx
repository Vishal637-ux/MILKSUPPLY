import React, { useRef } from "react";

const ProductSlider = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  const products = [
    { name: "Cow Milk", price: "₹60 / Litre", img: "https://plus.unsplash.com/premium_photo-1682129071833-65eed17bcf11?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    { name: "Buffalo Milk", price: "₹70 / Litre", img: "https://media.istockphoto.com/id/516653727/photo/water-buffalo.jpg?s=2048x2048&w=is&k=20&c=BVjrvLlFzG9X5NW7cmJSypBplavb0EWWgMOHV7bQ7BE=" },
    { name: "Ghee", price: "₹550 / 500g", img: "https://media.istockphoto.com/id/933846730/photo/homemade-clarified-butter-ghee.jpg?s=2048x2048&w=is&k=20&c=PDtCFrPwX0-0TF95T28BNodjybhRrOycvRrO8GYe_Ww=" },
    { name: "Paneer", price: "₹280 / Kg", img:  "https://media.istockphoto.com/id/1210307314/photo/homemade-indian-paneer-cheese-made-from-fresh-milk-and-lemon-juice-diced-in-a-wooden-bowl-on.jpg?s=2048x2048&w=is&k=20&c=PKc7EEfJsysYw_DWpM-9DJ_Nb2aiPix-oG1JKyyaWWw=" },
    { name: "Curd", price: "₹90 / Kg", img: "https://media.istockphoto.com/id/1500599489/photo/fresh-curd-dairy-product.webp?a=1&b=1&s=612x612&w=0&k=20&c=Gxw57pawR3v8y-MpqRcmgH_BAi3iZR2BNVtyXdKRhlM="},
    { name: "Butter", price: "₹420 / 500g", img:" https://plus.unsplash.com/premium_photo-1700440539073-c769891a9e3f?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Cheese", price: "₹350 / 400g", img:" https://images.unsplash.com/photo-1683314573422-649a3c6ad784?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Lassi", price: "₹35 / Glass", img:  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDJl5giiE26PIj2AiDVRiVzwuqVuXVJX7MHg&s" },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">Our Products</h2>

      <div className="relative">
        
        {/* LEFT ARROW */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-lg p-4 rounded-full z-20 hover:bg-gray-200"
        >
          ←
        </button>

        {/* SCROLL CONTAINER */}
        <div
          ref={scrollRef}
          className="flex overflow-x-scroll no-scrollbar gap-6 px-12 scroll-smooth"
        >
          {products.map((product, index) => (
            <div
              key={index}
              className="min-w-[220px] bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-5 cursor-pointer"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-40 object-cover rounded-xl mb-4"
              />

              <h3 className="text-xl font-semibold text-gray-900 text-center">
                {product.name}
              </h3>

              <p className="text-gray-600 text-sm text-center mt-1">
                {product.price}
              </p>
            </div>
          ))}
        </div>

        {/* RIGHT ARROW */}
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg p-4 rounded-full z-20 hover:bg-gray-200"
        >
          →
        </button>
      </div>
    </section>
  );
};

export default ProductSlider;
