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

const About2= () => {
  const services = [
    {
      icon: <FaCar size={40} className="text-red-600" />,
      title: "True Value",
      description: "Trusted platform for buying & selling certified pre-owned cars.",
      link: "/true-value"
    },
    {
      icon: <FaGasPump size={40} className="text-red-600" />,
      title: "Accessories",
      description: "Genuine Maruti Suzuki accessories customized for your needs.",
      link: "/accessories"
    },
    {
      icon: <BsTools size={40} className="text-red-600" />,
      title: "Service",
      description: "Trained technicians ensuring a hassle-free service experience.",
      link: "/book-service"
    },
    {
      icon: <RiSteering2Line size={40} className="text-red-600" />,
      title: "Driving School",
      description: "Driving training with modern simulators & certified trainers.",
      link: "/driving-school"
    }
  ];

  return (
    <>
      <Helmet>
        <title>About GEM Motors | Trusted Maruti Suzuki Dealership in Hyderabad</title>
      </Helmet>
      <Header />

      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative h-[400px] lg:h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2400"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
          alt="About GEM Motors"
        />

        <div className="absolute inset-0 flex items-center justify-center text-center text-white px-5">
          <div>
            <h1 className="text-3xl lg:text-5xl font-bold">About GEM Motors</h1>
            <p className="mt-4 text-lg lg:text-xl opacity-90 max-w-2xl mx-auto">
              Two decades of trust, innovation, and automotive excellence.
            </p>
          </div>
        </div>
      </section>


{/* ------------------- OUR JOURNEY (CENTER TIMELINE) ------------------- */}
<section className="max-w-screen-xl mx-auto px-5 py-20">
  <h2 className="text-3xl lg:text-4xl font-bold text-center">Our Journey</h2>
  <div className="bg-red-600 h-1 w-20 mx-auto mt-2 mb-12 rounded"></div>

  <div className="relative">

    {/* Center Vertical Line */}
    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-red-600 rounded-full"></div>

    <div className="space-y-20">

      {/* --- 2007 LEFT SIDE --- */}
      <div className="flex items-center w-full">
        <div className="w-1/2 pr-10 text-right">
          <div className="bg-white shadow-lg p-6 rounded-lg inline-block hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">The Beginning</h3>
            <p className="mt-3 text-gray-700">
              GEM Motors began in Hyderabad’s IT Hub with a premium Maruti Suzuki
              showroom and world-class workshops.
            </p>
          </div>
        </div>

        {/* Year Circle */}
        <div className="w-20 flex justify-center">
          <div className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center font-bold shadow-xl">
            2007
          </div>
        </div>

        <div className="w-1/2"></div>
      </div>

      {/* --- 2008 RIGHT SIDE --- */}
      <div className="flex items-center w-full">
        <div className="w-1/2"></div>

        {/* Year Circle */}
        <div className="w-20 flex justify-center">
          <div className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center font-bold shadow-xl">
            2008
          </div>
        </div>

        <div className="w-1/2 pl-10">
          <div className="bg-white shadow-lg p-6 rounded-lg inline-block hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">True Value Launched</h3>
            <p className="mt-3 text-gray-700">
              Introduced Maruti Suzuki True Value for certified pre-owned cars and
              won the prestigious “Best Dealer Award.”
            </p>
          </div>
        </div>
      </div>

      {/* --- 2015 LEFT SIDE --- */}
      <div className="flex items-center w-full">
        <div className="w-1/2 pr-10 text-right">
          <div className="bg-white shadow-lg p-6 rounded-lg inline-block hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">Expansion Into Two-Wheelers</h3>
            <p className="mt-3 text-gray-700">
              Launched Gem Automotive LLP, becoming authorized dealers for Suzuki
              Motorcycle India.
            </p>
          </div>
        </div>

        {/* Year Circle */}
        <div className="w-20 flex justify-center">
          <div className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center font-bold shadow-xl">
            2015
          </div>
        </div>

        <div className="w-1/2"></div>
      </div>

      {/* --- 2018 RIGHT SIDE --- */}
      <div className="flex items-center w-full">
        <div className="w-1/2"></div>

        {/* Year Circle */}
        <div className="w-20 flex justify-center">
          <div className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center font-bold shadow-xl">
            2018
          </div>
        </div>

        <div className="w-1/2 pl-10">
          <div className="bg-white shadow-lg p-6 rounded-lg inline-block hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">Nexa & New Expansions</h3>
            <p className="mt-3 text-gray-700">
              Launched Nexa showroom and expanded operations across Telangana:
              Manikonda, Sun City, Chevella, Vikarabad, and more.
            </p>
          </div>
        </div>
      </div>

      {/* --- 2025 LEFT SIDE --- */}
      <div className="flex items-center w-full">
        <div className="w-1/2 pr-10 text-right">
          <div className="bg-white shadow-lg p-6 rounded-lg inline-block hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">Best Value Launched</h3>
            <p className="mt-3 text-gray-700">
              Introduced Best Value — a dedicated division for pre-owned motorcycles.
            </p>
          </div>
        </div>

        {/* Year Circle */}
        <div className="w-20 flex justify-center">
          <div className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center font-bold shadow-xl">
            2025
          </div>
        </div>

        <div className="w-1/2"></div>
      </div>

      {/* --- NOW RIGHT SIDE --- */}
      <div className="flex items-center w-full">
        <div className="w-1/2"></div>

        {/* Year Circle */}
        <div className="w-20 flex justify-center">
          <div className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center font-bold shadow-xl">
            Now
          </div>
        </div>

        <div className="w-1/2 pl-10">
          <div className="bg-white shadow-lg p-6 rounded-lg inline-block hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">A Trusted Automotive Leader</h3>
            <p className="mt-3 text-gray-700">
              Today, GEM Motors stands as a multi-brand automotive powerhouse built
              on trust, integrity, innovation, and two decades of excellence.
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>



      {/* ------------------- MD SECTION ------------------- */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-screen-xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8 my-auto">
            <h2 className="text-3xl lg:text-4xl font-bold">Meet Our Managing Director</h2>
            <p className="leading-relaxed text-gray-700">
              <strong>Mr. E. Raju Yadav</strong>, a visionary entrepreneur, leads 
              GEM Motors with over two decades of diverse business experience. His 
              passion for automobiles and his strategic leadership have shaped GEM Motors 
              into one of the most trusted Maruti Suzuki dealerships in Telangana.
            </p>

            <p className="leading-relaxed text-gray-700">
              Under his guidance, GEM Motors expanded across Arena, Nexa, True Value, 
              Commercial, and Suzuki Motorcycles—setting new benchmarks in customer 
              experience, innovation, and operational excellence.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000"
            className="rounded-lg shadow-lg w-full h-[500px] object-cover object-top"
            alt="Managing Director"
          />
        </div>
      </section>

      {/* ------------------- WHY CHOOSE US ------------------- */}
      <section className="max-w-screen-xl mx-auto px-5 py-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-center">Why Choose Us?</h2>
        <div className="bg-red-600 h-1 w-20 mx-auto mt-2 mb-10 rounded"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              Choosing <strong>GEM Motors</strong> means choosing a partner built on 
              <strong>trust, innovation, reliability</strong> and <strong>customer-centric service</strong>.
            </p>

            <ul className="space-y-3">
              <li>✔ <strong>Trusted Legacy Since 2007</strong> across Arena, Nexa, True Value & Suzuki.</li>
              <li>✔ <strong>Customer-Centric Approach</strong> with strong referral-driven business.</li>
              <li>✔ <strong>Pioneers of Sunday & Night Service</strong> — later adopted nationwide.</li>
              <li>✔ <strong>State-of-the-Art Facilities</strong> designed for comfort and efficiency.</li>
              <li>✔ <strong>Wide Network</strong> across Telangana for easy accessibility.</li>
              <li>✔ <strong>Dedicated Teams</strong> ensuring a seamless buying and ownership journey.</li>
            </ul>
          </div>

          <img
            src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2340"
            className="rounded-lg shadow-lg w-full h-[450px] object-cover"
            alt="Choose GEM Motors"
          />
        </div>
      </section>

      {/* ------------------- SERVICES CARDS ------------------- */}
      <section className="bg-gray-50 py-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-center">Our Services</h2>
        <div className="bg-red-600 h-1 w-20 mx-auto mt-2 mb-10 rounded"></div>

        <div className="max-w-screen-xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition"
            >
              <div className="flex justify-center">{service.icon}</div>
              <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{service.description}</p>

              <a
                href={service.link}
                className="mt-4 inline-block border border-gray-500 px-5 py-2 rounded-full hover:bg-black hover:text-white transition"
              >
                Explore
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------- ACHIEVEMENTS ------------------- */}
      <section className="max-w-screen-xl mx-auto px-5 py-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-center">Our Achievements</h2>
        <div className="bg-red-600 h-1 w-20 mx-auto mt-2 mb-10 rounded"></div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {awards.map((img, i) => (
            <img
              key={i}
              src={img}
              className="rounded-lg shadow-md h-[250px] w-full object-cover hover:scale-105 transition"
              alt={`Award ${i}`}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About2;

