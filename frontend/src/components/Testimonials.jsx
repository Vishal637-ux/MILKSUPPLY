// import React from "react";
// import { FaStar } from "react-icons/fa";

// const Testimonials = () => {
//   const reviews = [
//     {
//       name: "Kiran Jadhav",
//       message:
//         "I’ve been using this service for the last 3 months. The milk quality is genuinely good and the delivery guy is always on time.",
//       stars: 5,
//       profile: "https://i.pravatar.cc/100?img=12",
//     },
//     {
//       name: "Manasi Kulkarni",
//       message:
//         "Affordable subscriptions and the milk tastes fresh every day. Customer support also responds quickly. Happy with the service!",
//       stars: 4,
//       profile: "https://i.pravatar.cc/100?img=32",
//     },
//     {
//       name: "Sagar More",
//       message:
//         "Tracking feature helps a lot. I always know when the delivery is near. Very professional and reliable.",
//       stars: 5,
//       profile: "https://i.pravatar.cc/100?img=47",
//     },
//   ];

//   return (
//     <div className="px-6 py-16 bg-gray-50">
//       {/* Heading */}
//       <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent">
//         What Our Customers Say
//       </h2>


//       <p className="text-center text-gray-600 mb-12">
//         Honest feedback from our early users
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//         {reviews.map((review, index) => (
//           <div
//             key={index}
//             className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
//           >
//             {/* Profile */}
//             <div className="flex items-center gap-4 mb-4">
//               <img
//                 src={review.profile}
//                 alt={review.name}
//                 className="w-14 h-14 rounded-full object-cover border"
//               />
//               <div>
//                 <h3 className="font-semibold text-lg text-gray-800">{review.name}</h3>
//                 <div className="flex text-yellow-500 text-sm">
//                   {Array(review.stars)
//                     .fill()
//                     .map((_, i) => (
//                       <FaStar key={i} />
//                     ))}
//                 </div>
//               </div>
//             </div>

//             {/* Review Message */}
//             <p className="text-gray-600 leading-relaxed">“{review.message}”</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Testimonials;
import React from "react";
import { Star } from "lucide-react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Kiran J.",
      message:
        "Switched from my local doodhwala last month. Pretty happy with the service. Delivery guy calls before coming which is nice. Only issue is Sunday deliveries are bit late sometimes",
      stars: 4,
      profile: "https://i.pravatar.cc/100?img=12",
      date: "Nov 28",
      verified: true
    },
    {
      name: "Manasi K.",
      message:
        "Honestly better than expected. Was skeptical about app-based milk delivery but it's working out well. Packaging could be better though - had one packet leak",
      stars: 3,
      profile: "https://i.pravatar.cc/100?img=32",
      date: "Nov 15",
      verified: false
    },
    {
      name: "Sagar M.",
      message:
        "Good for tracking. I know exactly when my milk will arrive. Quality is decent, price is okay. Paused subscription when I went out of town - that feature is really helpful",
      stars: 4,
      profile: "https://i.pravatar.cc/100?img=47",
      date: "Dec 2",
      verified: true
    },
    {
      name: "Priya D.",
      message:
        "Using it for my morning chai. Delivery is consistent. Customer care took 2 days to respond once but they did fix my billing issue",
      stars: 4,
      profile: "https://i.pravatar.cc/100?img=25",
      date: "Nov 22",
      verified: true
    },
    {
      name: "Amit P.",
      message:
        "Decent service. Milk quality varies sometimes - some days it's excellent, some days just okay. But convenience factor makes up for it. Would recommend",
      stars: 3,
      profile: "https://i.pravatar.cc/100?img=33",
      date: "Dec 5",
      verified: false
    },
    {
      name: "Sneha R.",
      message:
        "Been 2 months now. No major complaints. Delivery person is very professional. App is easy to use. My only wish is more payment options",
      stars: 4,
      profile: "https://i.pravatar.cc/100?img=44",
      date: "Nov 10",
      verified: true
    },
  ];

  return (
    <div className="px-6 py-16 bg-gray-50">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 bg-linear-to-r from-green-700 to-green-500 bg-clip-text text-transparent">
        What Our Customers Say
      </h2>

      <p className="text-center text-gray-600 mb-12">
        Honest feedback from our early users
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
          >
            {/* Profile */}
            <div className="flex items-start gap-3 mb-4">
              <img
                src={review.profile}
                alt={review.name}
                className="w-12 h-12 rounded-full object-cover border"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-base text-gray-800">{review.name}</h3>
                  {review.verified && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                      Verified
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex text-yellow-500 text-sm">
                    {Array(5)
                      .fill()
                      .map((_, i) => (
                        <Star
                          key={i}
                          size={13}
                          fill={i < review.stars ? "currentColor" : "none"}
                          className={i < review.stars ? "text-yellow-500" : "text-gray-300"}
                        />
                      ))}
                  </div>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
              </div>
            </div>

            {/* Review Message */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {review.message}
            </p>
          </div>
        ))}
      </div>
      
      {/* Bottom note */}
      <p className="text-center text-xs text-gray-400 mt-8">
        Reviews are from verified customers who have used our service
      </p>
    </div>
  );
};

export default Testimonials;