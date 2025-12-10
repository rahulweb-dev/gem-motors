import { BiUser } from "react-icons/bi";
import { FaQuoteRight, FaStar } from "react-icons/fa6";

// Dummy review data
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
];

const TestimonialCard = ({ name, review, rating }) => {
  return (
    <div className="border space-y-2 border-gray-200 p-5 rounded-lg">
      <div className="flex items-center justify-end w-full">
        <FaQuoteRight className="text-red-600" size={30} />
      </div>
      <div>
        {Array.from({ length: rating }).map((_, index) => (
          <FaStar key={index} className="text-yellow-400 inline-block" />
        ))}
      </div>
      <p className="line-clamp-5 text-sm text-gray-500">{review}</p>
      <div className="flex items-center gap-2">
        <div className="bg-gray-100 rounded-full w-fit p-2">
          <BiUser size={28} />
        </div>
        <p className="font-medium">{name}</p>
      </div>
    </div>
  );
};

export const Testimonials = () => {
  return (
    <div className="my-10">
      <h3 className="xl:text-3xl md:text-xl text-lg font-bold text-center">
        Happy Customers
      </h3>
      <div className="bg-red-600 h-1 rounded-full w-20 mx-auto my-1"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-5 gap-5">
        {reviews.map((review, index) => (
          <TestimonialCard
            key={index}
            name={review.name}
            review={review.review}
            rating={review.rating}
          />
        ))}
      </div>
    </div>
  );
};
