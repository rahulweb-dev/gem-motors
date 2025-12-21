import { useState } from "react";
import EnquiryModal from "./EnquiryModal";
import { Link } from "react-router-dom";
import Header from "../../components/navbar/Header";
import Footer from "../../components/footer/Footer";
import { Helmet } from "react-helmet";
const carData = [
  {
    id: 1,
    img: require('../../assets/thumbnails/alto-k10.webp'),
    year: "2010",
    fuel: "Petrol",
    km: "64871",
    name: "Maruti Alto LXI",
    price: "195000.00*",
  },
  {
    id: 2,
    img: require('../../assets/thumbnails/brezza.webp'),
    year: "2014",
    fuel: "Petrol",
    km: "52340",
    name: "Maruti Wagon R VXI",
    price: "325000.00*",
  },
  {
    id: 3,
    img: require('../../assets/thumbnails/ertiga.webp'),
    year: "2016",
    fuel: "Diesel",
    km: "68900",
    name: "Maruti Swift VDI",
    price: "425000.00*",
  },
];

export default function BuyCar() {
  const [cars, setCars] = useState(carData);
  const [search, setSearch] = useState("");
  const [fuel, setFuel] = useState("");
  const [year, setYear] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);

  /* ---------------- FILTER LOGIC ---------------- */
  const filteredCars = cars.filter((car) => {
    return (
      car.name.toLowerCase().includes(search.toLowerCase()) &&
      (fuel ? car.fuel === fuel : true) &&
      (year ? car.year === year : true)
    );
  });

  /* ---------------- ENQUIRE HANDLER ---------------- */
  const handleEnquire = (car) => {
    setSelectedCar(car);
    setOpenModal(true);
  };

  return (
    <>
      <Helmet>
        <title>
          Maruti Suzuki True Value in Hyderabad | Buy & Sell Certified Used Cars
        </title>
        <meta
          name="description"
          content="Maruti Suzuki True Value Showroom in Hyderabad. Buy & Sell used cars in Hyderabad."
        />
      </Helmet>

      <Header />

      <img
        src={require("../../assets/About/truevalue.jpg")}
        className="w-full lg:h-[550px] object-cover"
        loading="lazy"
        alt="truevalue banner"
      />

      <div className="shadow sm:px-0 px-4">
        <p className="mx-auto container py-4">
          <Link to="/">Home</Link> / Used Cars
        </p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-10 font-sans">
        {/* ---------------- SUBTITLE ---------------- */}
        <p className="text-xl text-black text-center mb-10 ">
          A trusted destination for buying pre-owned cars
        </p>
        {/* ---------------- SEARCH FILTERS ---------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <input
            type="text"
            placeholder="Search Model"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <select
            value={fuel}
            onChange={(e) => setFuel(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          >
            <option value="">Fuel</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
          </select>

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          >
            <option value="">Year</option>
            <option value="2010">2010</option>
            <option value="2015">2015</option>
          </select>
        </div>

        {/* ---------------- CAR GRID ---------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-[22px] shadow-[0_8px_18px_rgba(0,0,0,0.18)] p-4 text-center"
            >
              <img
                src={car.img}
                alt="car"
                className="w-full h-[210px] object-cover rounded-[18px]"
              />

              <div className="flex justify-between text-sm mt-3">
                <span>{car.year}</span>
                <span>{car.fuel}</span>
                <span>{car.km}</span>
              </div>

              <div className="flex justify-between font-semibold text-sm mt-3">
                <span>{car.name}</span>
                <span>{car.price}</span>
              </div>

              <button
                onClick={() => handleEnquire(car)}
                className="w-40 mt-4 py-2 rounded-full text-white text-sm bg-[#d43c2c] hover:bg-[#2E2583]"
              >
                Enquire
              </button>
            </div>
          ))}
        </div>

        {/* ---------------- BOTTOM FORM ---------------- */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-[#d43c2c] mb-1">
            Could not find right model?
          </h2>
          <p className="text-sm mb-8">
            fill out the form our executive get back to you!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {["Name *", "Phone Number*", "Email ID*", "Your Requirements"].map(
              (label, i) => (
                <div key={i} className="text-left">
                  <label className="text-sm">{label}</label>
                  <input className="w-full border-b border-gray-400 outline-none py-2" />
                </div>
              )
            )}
          </div>

          <p className="text-[11px] text-left max-w-3xl mx-auto mt-6">
            Disclaimer: I agree that by clicking the "Submit" button below, I am
            explicitly soliciting a call/message from Gem Motors Pvt. Ltd.
          </p>

          <button className="mt-6 bg-[#d43c2c] text-white px-10 py-2 rounded-full text-sm">
            Submit
          </button>
        </div>

        {/* ---------------- ENQUIRE MODAL ---------------- */}
        {openModal && (
          <EnquiryModal car={selectedCar} onClose={() => setOpenModal(false)} />
        )}
      </div>
      <Footer />
    </>
  );
}
