import { FaCar, FaGasPump } from "react-icons/fa6";
import { BsTools } from "react-icons/bs";
import { RiSteering2Line } from "react-icons/ri";
import { Link } from "react-router-dom";
import { FaCarCrash } from "react-icons/fa";
import { list } from "postcss";
export const OurServices = () => {
  const services = [
    {
      icon: <FaCar size={60} className="text-red-600" />,
      title: "Truevalue",
      description:
        "Trusted and user friendly platform for buying, selling and exchanging pre-owned cars.",
      buttonText: "Explore",
      link: "/truevalue",
    },
    // {
    //   icon: <FaGasPump size={40} className="text-red-600" />,
    //   title: "Accessories",
    //   description:
    //     "Maruti suzuki genuine accessories customized to your needs.",
    //   buttonText: "Explore",
    // },
    {
      icon: <FaCarCrash size={60} className="text-red-600" />,
      title: "Insurance",
      description:
        "Get hassle-free Maruti Suzuki insurance renewal & claims support with trusted partners.",
      buttonText: "Renew Now",
      link: "/insurance",
    },

    {
      icon: <BsTools size={60} className="text-red-600 hover:text-white" />,
      title: "Book a Service",
      description: "Maruti suzuki trained professionals for a hassle free.",
      buttonText: "Explore",
      link: "/book-a-service",
    },
    {
      icon: <RiSteering2Line size={60} className="text-red-600" />,
      title: "Driving School",
      description:
        "Maruti Driving schools with latest technology enabled simulators.",
      buttonText: "Explore",
      link: "/driving-school",
    },
  ];

  return (
    <div className="">
      <h3 className="xl:text-3xl md:text-xl text-lg font-medium text-center  ">
        Our Services
      </h3>
      <div className="bg-red-600 h-1 rounded-full w-20 md:w-[100px] xl:w-[180px] mx-auto my-2"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 mt-10  lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div className="bg-gray-100 h-[300px] rounded-sm p-5 hover:bg-gray-400 hover:text-white" key={index}>
            <div className="flex flex-col space-y-8 items-center justify-center">
              {service.icon}

              <h1 className="text-lg font-medium">{service.title}</h1>
              <p className=" hover:text-white line-clamp-2 text-sm text-center">
                {service.description}
              </p>
              <Link to={service.link}>
                <button className="text-base border border-gray-500 hover:bg-black hover:text-white duration-200 transition-all px-4 py-1.5 rounded-full">
                  {service.buttonText}
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
