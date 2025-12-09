// import React from "react";
//  import Footer from "../components/Footer";
// import Navbar from "../components/Navbar";
// import Carousel from "../components/Carousel";



// const Home = () => {
//   return (
//     <div className="w-full min-h-screen flex flex-col">

//       {/* Navbar */}
//       <Navbar />

//       {/* <nav className="w-full flex items-center justify-between px-6 py-4 shadow">
//         <div className="flex items-center gap-2">
//           <img src={logo} alt="logo" className="w-10" />
//           <h1 className="text-xl font-bold">Milk Supply</h1>
//         </div>

//         <div className="flex gap-4">
//           <button className="text-gray-700 hover:text-black">Login</button>
//           <button className="text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700">
//             Register
//           </button>
//         </div>
//       </nav> */}

//       {/* Banner Section */}
//       <section className="w-full bg-blue-100 flex flex-col items-center justify-center py-24 text-center">
//         <h1 className="text-4xl font-bold mb-4">Fresh Milk Delivered</h1>
//         <p className="text-gray-600 mb-6">Daily fresh & pure milk at your doorstep</p>
//         {/* <button className="bg-green-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-green-700">
//           Order Now
//         </button> */}
//       </section>

//       {/* Why Choose Us */}
//       <section className="py-16 px-6">
//         <h2 className="text-3xl font-bold text-center mb-10">
//           Why Choose Us?
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//           <div className="p-6 shadow-lg rounded-xl bg-white">
//             <h3 className="text-xl font-semibold mb-2">Daily Fresh Milk</h3>
//             <p className="text-gray-600">Delivered fresh every morning.</p>
//           </div>

//           <div className="p-6 shadow-lg rounded-xl bg-white">
//             <h3 className="text-xl font-semibold mb-2">Track Deliveries</h3>
//             <p className="text-gray-600">Know exactly when your milk arrives.</p>
//           </div>

//           <div className="p-6 shadow-lg rounded-xl bg-white">
//             <h3 className="text-xl font-semibold mb-2">Easy Subscriptions</h3>
//             <p className="text-gray-600">Weekly or monthly — your choice.</p>
//           </div>

//         </div>
//       </section>

//       {/* Footer
//       <footer className="w-full text-center py-4 bg-gray-800 text-white mt-auto">
//         © 2025 Milk Supply. All rights reserved.
//       </footer> */}

// <Footer />


//     </div>
//   );
// };

// export default Home;
import React from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Carousel from "../components/Carousel";
import Testimonials from "../components/Testimonials";
import ProductSlider from "../components/ProductSlider";




const Home = () => {
  return (
    <div className="w-full min-h-screen flex flex-col">

      {/* Navbar */}
      <Navbar />

      {/* Carousel */}
      <div className="w-full">
        <Carousel />
      </div>

      {/* Banner Section
      <section className="w-full bg-blue-100 flex flex-col items-center justify-center py-24 text-center">
        <h1 className="text-4xl font-bold mb-4">Fresh Milk Delivered</h1>
        <p className="text-gray-600 mb-6">
          Daily fresh & pure milk at your doorstep
        </p>
      </section> */}

      {/* Why Choose Us */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="p-6 shadow-lg rounded-xl bg-white">
            <h3 className="text-xl font-semibold mb-2">Daily Fresh Milk</h3>
            <p className="text-gray-600">Delivered fresh every morning.</p>
          </div>

          <div className="p-6 shadow-lg rounded-xl bg-white">
            <h3 className="text-xl font-semibold mb-2">Track Deliveries</h3>
            <p className="text-gray-600">Know exactly when your milk arrives.</p>
          </div>

          <div className="p-6 shadow-lg rounded-xl bg-white">
            <h3 className="text-xl font-semibold mb-2">Easy Subscriptions</h3>
            <p className="text-gray-600">Weekly or monthly — your choice.</p>
          </div>

        </div>
      </section>



{/* Our Products Section */}
{/* <section className="py-16 px-6 bg-gray-50">
  <h2 className="text-3xl font-bold text-center mb-12">
    Our Products
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

    {/* Product Card */}
    {/* <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
      <img
        src="https://cdn-icons-png.flaticon.com/512/2900/2900838.png"
        alt="Cow Milk"
        className="w-20 mx-auto mb-4"
      />
      <h3 className="text-xl font-semibold text-center">Cow Milk</h3>
    </div> */}

    {/* Product Card */}
    {/* <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
      <img
        src="https://cdn-icons-png.flaticon.com/512/1998/1998674.png"
        alt="Buffalo Milk"
        className="w-20 mx-auto mb-4"
      />
      <h3 className="text-xl font-semibold text-center">Buffalo Milk</h3>
    </div> */}

    {/* Product Card
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3076/3076199.png"
        alt="Ghee"
        className="w-20 mx-auto mb-4"
      />
      <h3 className="text-xl font-semibold text-center">Ghee</h3>
    </div> */}

    {/* Product Card */}
    {/* <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
      <img
        src="https://cdn-icons-png.flaticon.com/512/355/355462.png"
        alt="Paneer"
        className="w-20 mx-auto mb-4"
      />
      <h3 className="text-xl font-semibold text-center">Paneer</h3>
    </div> */}

    {/* Product Card */}
    {/* <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
      <img
        src="https://cdn-icons-png.flaticon.com/512/4757/4757450.png"
        alt="Curd"
        className="w-20 mx-auto mb-4"
      />
      <h3 className="text-xl font-semibold text-center">Curd</h3>
    </div>

  </div> */}
{/* </section> */} 
<ProductSlider />
<Testimonials />



      <Footer />
    </div>
  );
};

export default Home;
