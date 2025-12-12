import { BiUser } from "react-icons/bi";
import { FaQuoteRight, FaStar } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const reviews = [
  {
    name: "Neha Kumar",
    review:
      "Excellent service and wonderful experience! Highly recommend to everyone. The attention to detail was extraordinary and beyond expectations.",
    rating: 5,
  },
  {
    name: "Sandeep Roy",
    review:
      "Great product! This exceeded my expectations. The team was incredibly helpful and friendly. I'll definitely be back for more.",
    rating: 5,
  },
  {
    name: "Aditi Sharma",
    review:
      "Fantastic experience! The product is of high quality, and the customer support was exceptional. Would love to recommend this to others.",
    rating: 4,
  },
  {
    name: "Rohit Mehta",
    review:
      "Smooth and professional service. The staff was supportive and guided me throughout the process. Loved the experience!",
    rating: 4,
  },
];

const TestimonialCard = ({ name, review, rating }) => {
  return (
    <div className="border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 p-6 rounded-xl bg-white space-y-3">
      <div className="flex items-center justify-end">
        <FaQuoteRight className="text-red-600 opacity-80" size={28} />
      </div>

      <div>
        {Array.from({ length: rating }).map((_, index) => (
          <FaStar key={index} className="text-yellow-400 inline-block" />
        ))}
      </div>

      <p className="line-clamp-5 text-sm text-gray-600 leading-relaxed">
        {review}
      </p>

      <div className="flex items-center gap-3 pt-2">
        <div className="bg-gray-100 rounded-full p-2">
          <BiUser size={26} className="text-gray-700" />
        </div>
        <p className="font-semibold text-gray-900">{name}</p>
      </div>
    </div>
  );
};

export const Testimonials = () => {
  return (
    <div className=" px-3">
      <h3 className="xl:text-3xl md:text-xl text-lg font-medium text-center ">
        Happy Customers
      </h3>

      <div className="bg-red-600 h-1 rounded-full w-20 mx-auto my-2"></div>

      <div className="mt-10 relative">
        {/* Custom Buttons */}
        {/* <div className="absolute -top-14 right-5 flex items-center gap-4 z-20">
          
          <button
            className="
      custom-prev 
      px-5 py-2 
      rounded-full 
      text-sm font-semibold 
      bg-gradient-to-r from-gray-100 to-gray-200 
      hover:from-gray-200 hover:to-gray-300
      shadow-md 
      hover:shadow-lg 
      transition-all 
      duration-300 
      text-gray-700
      border border-gray-300
      hover:scale-105
    "
          >
            ⬅️ Prev
          </button>

        
          <button
            className="
      custom-next 
      px-5 py-2 
      rounded-full 
      text-sm font-semibold 
      bg-gradient-to-r from-red-500 to-red-600 
      hover:from-red-600 hover:to-red-700
      text-white 
      shadow-md 
      hover:shadow-xl 
      transition-all 
      duration-300 
      border border-red-700/30
      hover:scale-105
    "
          >
            Next ➡️
          </button>
        </div> */}

        <Swiper
          modules={[Pagination, Autoplay, Navigation]}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          loop={true}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          pagination={{ clickable: true }}
          spaceBetween={20}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
        >
          {reviews.map((item, index) => (
            <SwiperSlide key={index}>
              <TestimonialCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
