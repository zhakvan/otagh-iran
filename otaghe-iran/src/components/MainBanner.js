import React from "react";

import slidesData from "../data/info/slidesData";

const Slides = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slidesData.length - 1 : prev - 1));
  };

  const { title, info, image } = slidesData[currentSlide];

  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-xl mx-4 my-6 shadow-lg p-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="md:w-1/2 text-center md:text-right">
          {/* سربرگ اسلاید */}
          <h2 className="text-2xl font-bold mb-4 text-center md:text-right">
            {title}
          </h2>
          {/* متن توضیحات اسلاید */}
          <p>{info}</p>
          {/* دکمه های اسلاید */}
          <div className="flex justify-center md:justify-start mt-14 gap-4">
            <button
              onClick={prevSlide}
              className="bg-white text-blue-600 px-4 py-1 rounded-full w-10 h-10 hover:bg-blue-100 text-sm transition"
            >
              {"→"}
            </button>
            <button
              onClick={nextSlide}
              className="bg-white text-blue-600 px-4 py-1 rounded-full w-10 h-10 hover:bg-blue-100 text-sm  transition"
            >
              {"←"}
            </button>
          </div>
        </div>
        {/* عکس اسلاید */}
        <div className="md:w-1/2">
          <img
            src={image}
            alt={title}
            className="w-full max-w-sm mx-auto rounded-md shadow-md"
          />
        </div>
      </div>
    </section>
  );
};

export default Slides;
