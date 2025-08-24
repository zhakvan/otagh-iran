import React from "react";
import DailyEvents from "./DailyEvents";
import SportsNews from "./SportNews";

const allNews = () => {
  return (
    <section className="bg-white py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* اخبار ویژه – ۲ ستون از ۳ */}
          <div className="md:col-span-2">
            <DailyEvents />
          </div>

          {/* رویدادهای روز – ۱ ستون از ۳ */}
          <div className="md:col-span-1">
            <SportsNews />
          </div>
        </div>
      </div>
    </section>
  );
};

export default allNews;
