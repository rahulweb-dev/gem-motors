import { Helmet } from "react-helmet";
import Footer from "../components/footer/Footer";
import Header from "../components/navbar/Header";
import { FaCar, FaGasPump } from "react-icons/fa6";
import { BsTools } from "react-icons/bs";
import { RiSteering2Line } from "react-icons/ri";

export const awards = [
  require("../assets/awards/1.jpeg"),
  require("../assets/awards/2.jpeg"),
  require("../assets/awards/3.jpeg"),
  require("../assets/awards/4.jpeg"),
  require("../assets/awards/5.jpeg"),
  require("../assets/awards/6.jpeg"),
  require("../assets/awards/7.jpeg"),
  require("../assets/awards/8.jpeg"),
  require("../assets/awards/9.jpeg"),
  require("../assets/awards/10.jpeg"),
  require("../assets/awards/11.jpeg"),
  require("../assets/awards/12.jpeg"),
  require("../assets/awards/13.jpeg"),
  require("../assets/awards/14.jpeg"),
];

const About = () => {
  const services = [
    {
      icon: <FaCar size={40} className="text-red-600" />,
      title: "Truevalue",
      description:
        "Trusted and user friendly platform for buying, selling and exchanging pre-owned cars.",
      buttonText: "Explore",
    },
    {
      icon: <FaGasPump size={40} className="text-red-600" />,
      title: "Accessories",
      description:
        "Maruti suzuki genuine accessories customized to your needs.",
      buttonText: "Explore",
    },
    {
      icon: <BsTools size={40} className="text-red-600" />,
      title: "Book a Service",
      description: "Maruti suzuki trained professionals for a hassle free.",
      buttonText: "Explore",
    },
    {
      icon: <RiSteering2Line size={40} className="text-red-600" />,
      title: "Driving School",
      description:
        "Maruti Driving schools with latest technology enabled simulators.",
      buttonText: "Explore",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Trusted Maruti Suzuki Car Dealers in Hyderabad |Maruti Suzuki Cars
          Hyderabad
        </title>
        <meta
          name="title"
          content="Trusted Maruti Suzuki Car Dealers in Hyderabad |Maruti Suzuki Cars Hyderabad"
        />
        <meta
          name="description"
          content="Gem Maruti Trusted Maruti Suzuki Car Dealers in Hyderabad. Viist Nearest Gem Maruti Suzuki Showroom Today and test drive your favourite Maruti car."
        />
      </Helmet>
      <Header />
      <div className="px-5 lg:px-0">
        <div className="container mx-auto mt-16 mb-8">
          <div className="flex justify-center">
            <p className="bg-red-600 text-white rounded-full px-7 py-2">
              About us
            </p>
          </div>
          <p className="uppercase font-semibold text-4xl text-center mt-3">
            Welcome to GEM motors
          </p>
          <div className="relative">
            <div className="h-1 bg-gray-500 mt-3 max-w-[100px] mx-auto"></div>
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto px-5 space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 ">
            <div className="col-span-1 ">
              <img
                src={
                  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                }
                className="mx-auto rounded-lg"
                loading="lazy"
                alt=""
              />
            </div>
            <div className="col-span-1 my-auto">
              <p className="font-semibold lg:text-4xl">
                How our journey started
              </p>
              <p className="mt-8">
                GEM Motors (India) Private Limited, started its sales operations
                in the IT Hub of Hyderabad in 2007 with sales outlets and two
                state of art workshops. Also started its Maruti TRUEVALUE
                operations in 2008 in Madhapur, aims of buying and selling of
                Maruti Vehicles. GEM Motors primarly focuses on providing better
                services to its customers. The Foundation of GEM is based on
                Hard Work, Sincerity, Integrity and Commitment of its team. The
                Group nurtures a culture of excellence & innovation, strives
                relentlessly to serve its customers.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="col-span-1 my-auto">
              <p className="font-semibold lg:text-4xl">Our MD</p>
              <p className="mt-8">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Delectus numquam ut odio quidem. Sequi aut ea, qui illo
                accusantium est totam nam dolores sint delectus, vel ratione
                blanditiis eligendi quos? Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Quia nemo laborum neque ea corrupti totam
                facere quae veritatis voluptate mollitia minima quisquam debitis
                qui vel temporibus eligendi vitae, illo nulla. Lorem ipsum dolor
                sit amet consectetur adipisicing elit. Quasi maxime explicabo
                reprehenderit tempora! Pariatur aspernatur minus dicta sequi
                eligendi. Impedit at non excepturi earum in facere, vel adipisci
                id nisi!
              </p>
            </div>
            <div className="col-span-1">
              <img
                src={
                  "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                }
                className="mx-auto rounded-lg h-[500px] w-full object-cover object-top"
                loading="lazy"
                alt=""
              />
            </div>
          </div>

          <div>
            <h3 className="xl:text-3xl md:text-xl text-lg font-bold text-center">
              Our Vision and Mission
            </h3>
            <div className="bg-red-600 h-1 rounded-full w-20 mx-auto my-1"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 mt-5 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <div className="bg-gray-100 rounded-sm p-5" key={index}>
                  <div className="flex flex-col space-y-3 items-center justify-center">
                    {service.icon}

                    <h1 className="text-lg font-medium">{service.title}</h1>
                    <p className="text-gray-600 line-clamp-2 text-sm">
                      {service.description}
                    </p>
                    <button className="text-base border border-gray-500 hover:bg-black hover:text-white duration-200 transition-all px-4 py-1.5 rounded-full">
                      {service.buttonText}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 !mb-20">
            <div className="col-span-1">
              <img
                src={
                  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                }
                className="mx-auto rounded-lg h-[500px] w-full object-cover object-top"
                loading="lazy"
                alt=""
              />
            </div>
            <div className="col-span-1 my-auto ml-10 ">
              <p className="font-semibold lg:text-4xl">Why choose us?</p>
              <p className="mt-8">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Delectus numquam ut odio quidem. Sequi aut ea, qui illo
                accusantium est totam nam dolores sint delectus, vel ratione
                blanditiis eligendi quos? Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Quia nemo laborum neque ea corrupti totam
                facere quae veritatis voluptate mollitia minima quisquam debitis
                qui vel temporibus eligendi vitae, illo nulla. Lorem ipsum dolor
                sit amet consectetur adipisicing elit. Quasi maxime explicabo
                reprehenderit tempora! Pariatur aspernatur minus dicta sequi
                eligendi. Impedit at non excepturi earum in facere, vel adipisci
                id nisi!
              </p>
            </div>
          </div>

          <div className="my-10">
            <h3 className="xl:text-3xl md:text-xl text-lg font-bold text-center">
              Our Achievements
            </h3>
            <div className="bg-red-600 h-1 rounded-full w-20 mx-auto my-1 "></div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-10 gap-2">
              {awards.map((img) => (
                <img
                  src={img}
                  key={img}
                  alt={`1${img}`}
                  loading="lazy"
                  className=" h-[300px] w-full object-cover rounded"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;
