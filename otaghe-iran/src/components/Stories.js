import React from "react";
import storiesData from "../data/info/storiesData";

const stories = () => {
  return (
    <section>
      <div className="flex overflow-x-auto gap-10 scrollbar-hide p-12">
        {storiesData.map((story) => (
          <div key={story.id} className="flex-shrink-0 w-24 text-center">
            <div className="w-20 h-20 rounded-full border-2 border-blue-500 p-0.5">
              <img
                className="w-full h-full rounded-full object-cover"
                src={story.img}
                alt={story.caption}
              />
            </div>
            <p className="text-sm mt-2 text-gray-700 leading-tight line-clamp-3">
              {story.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default stories;
