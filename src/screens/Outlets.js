import { LuPhone } from "react-icons/lu";
import { SlTag } from "react-icons/sl";
import { Link } from "react-router-dom";
import Footer from "../components/footer/Footer";
import Header from "../components/navbar/Header";
import { useState } from "react";

// ---------------- FILTER BUTTON OPTIONS ----------------
const filterOptions = [
  { key: "all", label: "All" },
  { key: "arena", label: "Arena" },
  { key: "nexa", label: "Nexa" },
  { key: "truevalue", label: "True Value" },
  { key: "commercial", label: "Commercial" },
  { key: "suzuki", label: "Suzuki" },
];

// ---------------- OUTLETS DATA (CLEAN TAGS) ----------------
const outlets = [
  // ARENA
  { name: "Arena Sales - Kondapur", address: "KONDAPUR MAIN ROAD", phone: 9912341452, tag: "arena" },
  { name: "Arena Sales - Manikonda", address: "SRV NO 135/A, Manikonda", phone: 9912340941, tag: "arena" },
  { name: "Arena Sales - Monibad", address: "CHILKUR ROAD, MOINABAD", phone: 9912345868, tag: "arena" },
  { name: "Arena Sales - Vikarabad", address: "NH -4 HYDERABAD - 501101", phone: 9912341674, tag: "arena" },
  { name: "Arena Sales - Chevella", address: "CHEVELLA TS 501503", phone: 9912341528, tag: "arena" },
  { name: "Arena Sales - Shabad", address: "SHABAD TS 509217", phone: 7997994919, tag: "arena" },
  { name: "Arena & Nexa Sales - Kothapet", address: "ASMANGADH ROAD, MALAKPET", phone: 9912345828, tag: "arena" },

  // NEXA
  { name: "Nexa Sales - Malakpet", address: "ASMANGADH ROAD, MALAKPET HYD", phone: 9912345830, tag: "nexa" },

  // TRUE VALUE
  { name: "True Value - Hydernagar", address: "HYDERNAGAR, KUKATPALLY", phone: 9912341526, tag: "truevalue" },
  { name: "True Value - Madhapur", address: "MADHAPUR, HYDERABAD", phone: 9912345869, tag: "truevalue" },

  // COMMERCIAL
  { name: "Commercial MDS - Suncity", address: "BANDLAGUDA MAIN ROAD", phone: 9912222582, tag: "commercial" },

  // SUZUKI CAR SHOWROOMS
  { name: "Suzuki Sales - Kondapur", address: "KIMS ROAD, KONDAPUR", phone: 7997994901, tag: "suzuki" },
  { name: "Suzuki Sales - Madinaguda", address: "MADEENAGUDA HYDERABAD", phone: 9912342658, tag: "suzuki" },
  { name: "Suzuki Sales - Erragadda", address: "ERRAGADDA HYDERABAD", phone: 9133392315, tag: "suzuki" },
  { name: "Suzuki Sales - Somajiguda", address: "RAJ BHAVAN ROAD, SOMAJIGUDA", phone: 9133392314, tag: "suzuki" },
  { name: "Suzuki Sales & Service - Krishna Nagar", address: "KRISHNA NAGAR, YOUSUFGUDA", phone: 9133392309, tag: "suzuki" },
  { name: "Suzuki Sales - Vikarabad", address: "SHIVAREDDY PET, VIKARABAD", phone: "9281092462", tag: "suzuki" },

  // SUZUKI BIKE SERVICE
  { name: "Suzuki Bikes Service - Vikarabad", address: "KONDAPUR SIGNAL", phone: "7997994868", tag: "suzuki" },
  { name: "Suzuki Bikes Service - Somajiguda", address: "SOMAJIGUDA HYDERABAD", phone: "9133392309", tag: "suzuki" },
  { name: "Suzuki Bikes Service - Erragadda", address: "ERRAGADDA HYDERABAD", phone: "9133392301", tag: "suzuki" },
  { name: "Suzuki Bikes Service - Madinaguda", address: "MADEENAGUDA HYDERABAD", phone: "991239892", tag: "suzuki" },
];

// ---------------- COMPONENT ----------------
function Outlets() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchValue, setSearchValue] = useState("");

  // FILTER + SEARCH LOGIC
  const filteredOutlets = outlets.filter((o) => {
    const matchesCategory = activeFilter === "all" || o.tag === activeFilter;
    const matchesSearch =
      o.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      o.address.toLowerCase().includes(searchValue.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Header />

      {/* Banner */}
      <img
        src={require("../assets/banners-2/Web-Banners-Outlet.webp")}
        className="w-full lg:h-[650px] object-cover"
        loading="lazy"
        alt="outlets"
      />

      {/* Breadcrumb */}
      <div className="shadow sm:px-0 px-4">
        <p className="mx-auto container py-4">
          <Link to="/">Home</Link> / Outlets
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="container mx-auto py-16 px-5">

        <h4 className="text-center font-semibold lg:text-2xl mb-10">Outlets</h4>

        {/* SEARCH BAR */}
        <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Search by location or outlet name..."
            className="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 outline-none"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filterOptions.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all border 
                ${
                  activeFilter === f.key
                    ? "bg-red-600 text-white border-red-600"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* OUTLETS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredOutlets.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md hover:shadow-xl rounded-xl border border-gray-200 overflow-hidden
                         transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Ribbon */}
              <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500"></div>

              <div className="p-6 flex flex-col flex-grow">
                <h5 className="text-lg font-semibold text-gray-900">{item.name}</h5>

                <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full my-2">
                  {item.tag}
                </span>

                <div className="space-y-3 text-gray-700 text-sm flex-grow">
                  <div className="flex gap-3 items-start">
                    <SlTag className="text-indigo-600 mt-1" />
                    <p className="leading-relaxed">{item.address}</p>
                  </div>

                  <div className="flex gap-3 items-center">
                    <LuPhone className="text-green-600" />
                    <a href={`tel:${item.phone}`} className="hover:text-green-700 transition">
                      {item.phone}
                    </a>
                  </div>
                </div>

                {/* MAP — FIXED HEIGHT */}
                <div className="mt-4">
                  <iframe
                    src={`https://www.google.com/maps?q=${encodeURIComponent(item.address)}&output=embed`}
                    className="w-full h-40 rounded-lg border border-gray-300 shadow-sm"
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Outlets;
