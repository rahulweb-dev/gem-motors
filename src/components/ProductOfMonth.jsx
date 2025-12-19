import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRef, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";

const vehicles = [
  {
    name: "XL6",
    image:
      "https://ik.imagekit.io/hsukyjske/Nivya-automobiles/Victoris/Colors/Eternal_blue_with_bluish_roof-min.png",
  },
  {
    name: "GRAND VITARA",
    image:
      "https://ik.imagekit.io/rahul116/grand-vitara/colors/nexa-blue-min.png",
  },
  {
    name: "JIMNY",
    image:
      "https://ik.imagekit.io/rahul116/jimny/colors/kinetic-yellow.png",
  },
];

const ProductOfMonth = () => {
  const swiperRef = useRef(null);
  const [realIndex, setRealIndex] = useState(0);

  return (
    <section className="relative overflow-hidden">
      {/* ===== TOP DARK BACKGROUND ===== */}
      <div
        className="absolute top-0 left-0 w-full h-[65%]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542362567-b07e54358753?q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* ===== WHITE FLOOR ===== */}
      <div className="absolute bottom-0 left-0 w-full h-[35%] bg-white" />

      {/* ===== CONTENT ===== */}
      <div className="relative z-10 pt-20 pb-24">
        {/* TITLE */}
        <div className="text-center text-white mb-14">
          <p className="uppercase tracking-[0.25em] text-sm">
            An Extraordinary Model Range
          </p>
          <h2 className="text-5xl font-bold mt-3">
            {vehicles[realIndex].name}
          </h2>
        </div>

        {/* ===== CAR STAGE ===== */}
        <Swiper
          modules={[Navigation, Autoplay]}
          onSwiper={(s) => (swiperRef.current = s)}
          onSlideChange={(s) => setRealIndex(s.realIndex)}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          centeredSlides
          slidesPerView={1}
          className="overflow-visible"
        >
          {vehicles.map((car, index) => (
            <SwiperSlide key={index}>
              {({ isActive, isPrev, isNext }) => (
                <div className="relative flex justify-center items-end h-[420px]">
                  <img
                    src={car.image}
                    alt={car.name}
                    className={`
                      absolute bottom-0 transition-all duration-700 ease-out
                      ${
                        isActive
                          ? "scale-100 z-20"
                          : isPrev
                          ? "-translate-x-[45%] scale-95 opacity-70"
                          : isNext
                          ? "translate-x-[45%] scale-95 opacity-70"
                          : "opacity-0"
                      }
                    `}
                    style={{
                      width: "700px",
                      filter: isActive ? "none" : "grayscale(10%)",
                    }}
                  />

                  {/* SHADOW */}
                  {isActive && (
                    <div className="absolute bottom-6 w-[420px] h-[30px] bg-black/30 blur-xl rounded-full" />
                  )}
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ===== NAV BUTTONS ===== */}
        <button
          onClick={() => swiperRef.current.slidePrev()}
          className="absolute left-10 top-1/2 -translate-y-1/2 z-20
          bg-white/30 hover:bg-white/60
          w-14 h-14 rounded-full flex items-center justify-center"
        >
          <FaChevronLeft size={22} />
        </button>

        <button
          onClick={() => swiperRef.current.slideNext()}
          className="absolute right-10 top-1/2 -translate-y-1/2 z-20
          bg-white/30 hover:bg-white/60
          w-14 h-14 rounded-full flex items-center justify-center"
        >
          <FaChevronRight size={22} />
        </button>
      </div>
    </section>
  );
};

export default ProductOfMonth;
