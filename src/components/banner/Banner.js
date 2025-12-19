import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { LuMoveRight } from "react-icons/lu";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";

function Banner() {
  const sliders = [
    {
      img: require("../../assets/banners-2/Web-Banners-Home-page-4.webp"),
    },
    {
      img: require("../../assets/banners-2/Web-Banners-Home-page-1.webp"),
    },
    {
      img: require("../../assets/banners-2/Web-Banners-Home-page-2.webp"),
    },
    {
      img: require("../../assets/banners-2/Web-Banners-Home-page-3.webp"),
    },
    

    // ⭐ NEW — INSURANCE BANNER ADDED
    {
      img: require("../../assets/banners-2/Web-Banners-Insurance.webp"),
    },
  ];

  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  return (
    <Swiper
      spaceBetween={30}
      autoplay={{ delay: 2500, disableOnInteraction: false }}
      navigation={{
        nextEl: navigationNextRef.current,
        prevEl: navigationPrevRef.current,
      }}
      onBeforeInit={(swiper) => {
        swiper.params.navigation.prevEl = navigationPrevRef.current;
        swiper.params.navigation.nextEl = navigationNextRef.current;
      }}
      loop={true}
      modules={[Autoplay, Navigation]}
      className="mySwiper slider-home"
    >
      {sliders.map((item, i) => (
        <SwiperSlide key={i}>
          <img
            src={item.img}
            loading="lazy"
            className="
              w-full 
              h-[250px]
              sm:h-[320px]
              md:h-[550px]
              lg:h-[550px]
              xl:h-[550px]

              object-cover  object-center
            "
            alt={`banner-${i}`}
            fill
          />
        </SwiperSlide>
      ))}

      {/* PREV BUTTON */}
      <div
        ref={navigationPrevRef}
        className="absolute left-3 sm:left-10 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 sm:p-3 cursor-pointer"
      >
        <LuMoveRight className="rotate-180" />
      </div>

      {/* NEXT BUTTON */}
      <div
        ref={navigationNextRef}
        className="absolute right-3 sm:right-10 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 sm:p-3 cursor-pointer"
      >
        <LuMoveRight />
      </div>
    </Swiper>
  );
}

export default Banner;
