import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import awardSvg1 from "../assets/awards/1.svg";
import awardSvg2 from "../assets/awards/2.svg";
import awardSvg3 from "../assets/awards/3.svg";
import awardSvg4 from "../assets/awards/4.svg";
import awardSvg5 from "../assets/awards/5.svg";
import awardSvg6 from "../assets/awards/6.svg";
import awardSvg8 from "../assets/awards/8.svg";
import awardSvg9 from "../assets/awards/9.svg";
import awardSvg10 from "../assets/awards/10.svg";
import awardSvg11 from "../assets/awards/11.svg";
import awardSvg12 from "../assets/awards/12.svg";
import awardSvg13 from "../assets/awards/13.svg";
import awardSvg14 from "../assets/awards/14.svg";

const awards = [
  { img: awardSvg1, title: "Dealer with Maximum Sales to Service Ratio" },
  { img: awardSvg2, title: "Highest MSD Activations" },
  { img: awardSvg3, title: "Maximum Sales Service Ratio" },
  { img: awardSvg4, title: "Best Workshop Performance" },
  { img: awardSvg5, title: "Highest MI Penetration" },
  { img: awardSvg6, title: "Highest AGS Sales" },
  { img: awardSvg8, title: "Highest Corporate Training" },
  { img: awardSvg9, title: "Highest Workshop Conversion Ratio" },
  { img: awardSvg10, title: "Outstanding Sales Performance" },
  { img: awardSvg11, title: "Best ISL Initiative" },
  { img: awardSvg12, title: "Highest Corporate Penetration" },
  { img: awardSvg13, title: "Best Fleet Performance" },
  { img: awardSvg14, title: "Highest Retail Growth" },

  { img: require("../assets/awards/1.jpeg"), title: "Award 1" },
  { img: require("../assets/awards/2.jpeg"), title: "Award 2" },
  { img: require("../assets/awards/3.jpeg"), title: "Award 3" },
  { img: require("../assets/awards/4.jpeg"), title: "Award 4" },
];

const Awards = () => {
  const [showAll, setShowAll] = useState(false);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="my-20 relative group">
      <h3 className="xl:text-3xl md:text-xl text-lg font-medium text-center">
        Awards
      </h3>
      <div className="bg-red-600 h-1 w-20 mx-auto my-2 rounded-full"></div>

      <Swiper
        modules={[Navigation, Autoplay]}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        loop
        spaceBetween={30}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        className="my-10"
      >
        {(showAll ? awards : awards.slice(0, 8)).map((award, index) => (
          <SwiperSlide key={index}>
            <div className="bg-[#F6F6F6] rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 text-center h-full">
              <img
                src={award.img}
                alt={award.title}
                className="h-[220px] w-full object-contain mx-auto"
              />
              <div className="flex justify-center mt-4 mb-2">
                <div className="w-12 h-[2px] bg-black"></div>
              </div>
              <p className="text-lg font-medium text-gray-800 px-2">
                {award.title}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* NAV BUTTONS */}
      <div
        ref={prevRef}
        className="absolute top-1/2 -translate-y-1/2 left-2 z-20
        bg-black/60 hover:bg-black text-white
        p-3 rounded-full cursor-pointer
        opacity-0 group-hover:opacity-100 transition"
      >
        ❮
      </div>

      <div
        ref={nextRef}
        className="absolute top-1/2 -translate-y-1/2 right-2 z-20
        bg-black/60 hover:bg-black text-white
        p-3 rounded-full cursor-pointer
        opacity-0 group-hover:opacity-100 transition"
      >
        ❯
      </div>

      <div className="flex justify-center mt-6">
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-6 py-2 border rounded-full hover:bg-black hover:text-white transition"
        >
          {showAll ? "Show Less" : "View All Awards"}
        </button>
      </div>
    </section>
  );
};

export default Awards;
