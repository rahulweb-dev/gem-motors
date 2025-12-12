"use client";
import { useState } from "react";

export default function CarColorSelector({ colors = [] }) {
  const [active, setActive] = useState(0);

  if (colors.length === 0) {
    return <p className="text-center text-red-600">No colors available</p>;
  }

  const current = colors[active];

  return (
    <div className="w-full max-w-3xl mx-auto bg-white shadow-xl rounded-3xl p-6 mt-10">
      {/* Car Image */}
      <div className="flex justify-center">
        <img
          src={current.img}
          alt={current.name}
          width={800}
          height={500}
          className="rounded-2xl transition-all duration-500 scale-100 hover:scale-[1.02]"
        />
      </div>

      {/* Color Options */}
      <div className="flex justify-center gap-4 mt-6">
        {colors.map((item, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`
              w-10 h-10 rounded-full border-2 shadow-lg transition-all duration-300 
              ${
                active === index
                  ? "scale-125 border-black shadow-2xl"
                  : "border-gray-300"
              }
            `}
            style={{ backgroundColor: item.colorCode }}
          />
        ))}
      </div>
      <p className="mt-4 text-lg font-semibold text-black px-6 py-2 rounded-full text-center w-full">
        {current.name}
      </p>
    </div>
  );
}
