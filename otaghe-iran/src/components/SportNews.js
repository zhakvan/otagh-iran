import React from "react";
import news from "../data/info/sportNewsData";

export default function SportsNews() {
  return (
    <div
      className="max-w-xs mr-1 mx-auto px-4 py-6 text-right font-vazir max-h-[1200px] overflow-hidden"
      dir="rtl"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">اخبار ورزش سه</h2>
        <a href="#" className="text-blue-600 text-sm">
          {"< "} مشاهده بیشتر
        </a>
      </div>

      {/* News List */}
      {news.map((item) => (
        <div key={item.id} className="mb-8">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-40 object-cover rounded-xl mb-4"
          />
          <h3 className="font-bold text-lg leading-snug">{item.title}</h3>
          <p className="text-sm text-gray-700 mt-2">{item.description}</p>
          <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
            <span>📅</span>
            {item.date}
          </p>
        </div>
      ))}
    </div>
  );
}
