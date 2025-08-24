import React from "react";

import eventsData from "../data/info/eventsData";

const DailyEvents = () => {
  return (
    <div className="mx-auto max-w-md max-h-[1300px] overflow-hidden px-1 mr-16 py-8 text-right font-vazir">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">رویداد های روز</h2>
        <div className="text-blue-600 text-sm cursor-pointer">
          {"< "} مشاهده بیشتر
        </div>
      </div>

      {eventsData.map((event) => (
        <div
          key={event.id}
          className="flex items-start gap-4 mb-6 border-b pb-4"
        >
          <img
            src={event.image}
            alt="event"
            className="w-24 h-24 object-cover rounded-lg"
          />
          <div>
            <h3 className="font-bold text-xl">{event.title}</h3>
            <p className="text-md text-gray-600 mt-1">{event.description}</p>
            <p className="text-sm text-gray-400 mt-2 flex items-center gap-1">
              <span>📅</span>
              {event.date}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DailyEvents;
