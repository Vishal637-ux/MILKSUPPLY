import React, { useState, useEffect } from "react";

const Carousel = () => {
  const originalSlides = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1637382752225-d7f97e1ddd03?q=80&w=1233&auto=format&fit=crop",
      title: "Daily Fresh Milk",
      subtitle: "Delivered to your doorstep every morning",
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1608634960479-c70cf0c3dece?fm=jpg&q=60&w=3000",
      title: "Pure & Healthy",
      subtitle: "Fresh from trusted local dairies",
    },
    {
      id: 3,
      img: "https://i.etsystatic.com/15655109/r/il/42bdfa/3125138315/il_570xN.3125138315_7owe.jpg",
      title: "Easy Subscriptions",
      subtitle: "Weekly or monthly — your choice",
    },
  ];

  // Add first + last duplicates
  const slides = [
    originalSlides[originalSlides.length - 1],
    ...originalSlides,
    originalSlides[0],
  ];

  const [current, setCurrent] = useState(1); // Start at first real slide
  const [transition, setTransition] = useState(true);

  const nextSlide = () => {
    setCurrent((prev) => prev + 1);
  };

  const prevSlide = () => {
    setCurrent((prev) => prev - 1);
  };

  // ⭐ Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // ⭐ Fix loop without backward animation
  useEffect(() => {
    if (current === slides.length - 1) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(1);
      }, 500);
    }

    if (current === 0) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(slides.length - 2);
      }, 500);
    }

    // Re-enable transition smoothly
    setTimeout(() => setTransition(true), 600);
  }, [current]);


  return (
    <div className="relative w-full h-64 md:h-[450px] overflow-hidden rounded-xl shadow-xl">

      {/* SLIDE WRAPPER */}
      <div
        className={`flex ${transition ? "transition-transform duration-500" : ""}`}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="relative w-full shrink-0">
            <img
              src={slide.img}
              className="w-full h-64 md:h-[450px] object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white">
              <h1 className="text-3xl md:text-5xl font-bold">{slide.title}</h1>
              <p className="text-md md:text-xl">{slide.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* BUTTONS */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/40 text-white p-3 rounded-full"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/40 text-white p-3 rounded-full"
      >
        ❯
      </button>
    </div>
  );
};

export default Carousel;
