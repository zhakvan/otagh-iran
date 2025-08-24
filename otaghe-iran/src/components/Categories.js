import React from "react";
import categoriesData from "../data/info/categoriesData";

const Categories = () => {
  return (
    <section className="bg-white py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap gap-3">
          {categoriesData.map((category, index) => (
            <button
              key={index}
              className="px-4 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm transition"
            >
              <span>{category.name}</span>
              <span>{category.icon}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
