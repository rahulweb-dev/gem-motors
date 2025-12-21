import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { GrFormPrevious, GrFormNext } from "react-icons/gr";
import { Autoplay, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "./Range.css";

const Range = () => {
  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const NexaData = [
    {
      id: 1,
      name: "Invicto",
      logo: "https://images-saboomaruti-in.s3.ap-south-1.amazonaws.com/nexa/thumbnails/Slider_logo/invicto.webp",
      backgroundImage: require("../../assets/About/istockphoto-1390835938-612x612.jpg"),
      explore: "/maruti-invicto-price-in-hyderabad",
      imgMobile:
        "https://images-saboomaruti-in.s3.ap-south-1.amazonaws.com/nexa/thumbnails/Invicto_final.png",
    },
    {
      id: 2,
      name: "XL6",
      logo: "https://images-saboomaruti-in.s3.ap-south-1.amazonaws.com/nexa/thumbnails/Slider_logo/xl6.webp",
      backgroundImage: require("../../assets/About/abstract-carbon-fiber-technology_1017-21352.avif"),
      explore: "/nexa-xl6-on-road-price-in-hyderabad",
      imgMobile:
        "https://images-saboomaruti-in.s3.ap-south-1.amazonaws.com/nexa/thumbnails/xl6_final.png",
    },
  ];

  return (
    <div
      className="mt-10 mb-3 bg-black select-none transition-all duration-1000"
      style={{
        backgroundImage: `url(${NexaData[activeSlideIndex].backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* HEADING */}
      <div className="container px-4 pt-6 mx-auto text-center text-white uppercase md:pt-20">
        <h2 className="text-2xl font-bold sm:text-4xl md:text-3xl">
          Product of the month
        </h2>
          <div className="bg-red-600 h-1 w-[300px] md:w-[370px] mx-auto mt-3 rounded-full"></div>
      </div>

      <div className="flex justify-center mt-6">
        <h3 className="text-white text-3xl md:text-4xl font-extrabold tracking-wider">
          {NexaData[activeSlideIndex].name}
        </h3>
      </div>

      {/* SWIPER */}
      <Swiper
        speed={1200}
        slidesPerView={1}
        centeredSlides
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: navigationNextRef.current,
          prevEl: navigationPrevRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = navigationPrevRef.current;
          swiper.params.navigation.nextEl = navigationNextRef.current;
        }}
        breakpoints={{
          1280: {
            slidesPerView: 2,
          },
        }}
        onSlideChange={(swiper) => setActiveSlideIndex(swiper.realIndex)}
        modules={[Navigation, Autoplay]}
        className="carSlider"
      >
        {NexaData.map((car) => (
          <SwiperSlide key={car.id} className="py-10">
            <Link to={car.explore} aria-label={`Explore ${car.name}`}>
              {/* MOBILE IMAGE */}
              <div className="flex justify-center ">
                <img
                  src={car.imgMobile}
                  alt={car.name}
                  className="w-full max-w-sm"
                />
              </div>
            </Link>
          </SwiperSlide>
        ))}

        {/* PREV */}
        <div
          ref={navigationPrevRef}
          className="absolute left-2 sm:left-10 top-1/2 -translate-y-1/2 z-10
          bg-gray-200/70 hover:bg-gray-200 rounded-full p-2 sm:p-3 cursor-pointer"
        >
          <GrFormPrevious className="text-2xl sm:text-3xl" />
        </div>

        {/* NEXT */}
        <div
          ref={navigationNextRef}
          className="absolute right-2 sm:right-10 top-1/2 -translate-y-1/2 z-10
          bg-gray-200/70 hover:bg-gray-200 rounded-full p-2 sm:p-3 cursor-pointer"
        >
          <GrFormNext className="text-2xl sm:text-3xl" />
        </div>
      </Swiper>

      {/* WHITE FLOOR */}
      <div className="h-14 md:h-24 bg-white -mt-20"></div>
    </div>
  );
};

export default Range;
