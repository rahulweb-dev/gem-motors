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
  { key: "drivingschool", label: "Driving School" },

];

// ---------------- OUTLETS DATA (CLEAN TAGS) ----------------
export const outlets = [
  // ------------------------------------------
  // ⭐ ARENA SALES + SERVICE
  // ------------------------------------------

  {
    name: "Arena Sales – Kondapur",
    address:
      "Survey No 64, Opp KIMS Hospital, Gachibowli–Miyapur Road, Kondapur, Hyderabad 500084",
    phone: "9912341452",
    tag: "arena",
    map: "https://www.google.com/maps/place/17%C2%B027'55.1%22N+78%C2%B022'01.4%22E"
  },

  {
    name: "Arena Sales/Service – Chevella",
    address:
      "Survey No. 17/A, Opp Indian Oil Petrol Pump, Chevella, Telangana 501503",
    phone: "9912341528",
    tag: "arena",
    map: "https://www.google.com/maps/place/Maruti+Suzuki+ARENA+(Gem+Motors,+Chevella)"
  },

  {
    name: "Arena Sales – Vikarabad (Yennapally Road)",
    address:
      "Yennapally, SH-4 Hyderabad Vikarabad Road, Vikarabad, Telangana 501101",
    phone: "9912341674",
    tag: "arena",
    map: "https://maps.app.goo.gl/JdJtVm92vSMRqfN86"
  },

  {
    name: "Arena Sales/Service – Moinabad (Aziznagar)",
    address: "Himayat Sagar Road, Aziznagar, Hyderabad 500075",
    phone: "9912345868",
    tag: "arena",
    map: "https://maps.app.goo.gl/a6iYZD7qbdGDnYbJ6"
  },

  {
    name: "Arena Sales/Service – Shabad",
    address: "Survey No. 467/1, Shabad, Telangana 509217",
    phone: "7997994919",
    tag: "arena",
    map: "https://www.google.com/maps/place/17%C2%B009'26.0%22N+78%C2%B007'59.7%22E"
  },

  {
    name: "Arena Service – Raghavendra Colony, Kondapur",
    address:
      "Plot No. 506-B, Raghavendra Society, Raja Rajeshwara Nagar, Kondapur, Hyderabad 500084",
    phone: "9912341526",
    tag: "arena",
    map: "https://maps.app.goo.gl/x6vNW8XcJ2T2bL2Q9"
  },

  {
    name: "Arena Service – Hydernagar",
    address:
      "Survey No. 165, 2-11-172, Hydernagar, Kukatpally, Hyderabad 500085",
    phone: "9912345869",
    tag: "arena",
    map: "https://maps.app.goo.gl/m41ePpn8cE8FutEy5"
  },

  {
    name: "Arena Service – Manikonda",
    address:
      "Survey No. 135/A, Shaikpet Main Road, Manikonda, Rajendranagar Mandal, Hyderabad 500089",
    phone: "9912340941",
    tag: "arena",
    map: "https://share.google/ukHSnQaCyV12TTm3D"
  },

  // ------------------------------------------
  // ⭐ ARENA TRUE VALUE (TV)
  // ------------------------------------------
  {
    name: "True Value – Madhapur",
    address: "Mega Hills, Madhapur, Hyderabad 500081",
    phone: "9912345869",
    tag: "truevalue",
    map: "https://maps.app.goo.gl/qi2oaL2dfEdXMh6R7"
  },

  {
    name: "True Value – Hydernagar",
    address:
      "9, Mumbai Highway Road, Hydernagar, RamNaresh Nagar, Kukatpally, Hyderabad 500085",
    phone: "9912341526",
    tag: "truevalue",
    map: "https://maps.app.goo.gl/94yDJyozPyT65NVT7"
  },

  // ------------------------------------------
  // ⭐ NEXA SALES + SERVICE
  // ------------------------------------------
  {
    name: "Nexa Sales – Malakpet",
    address:
      "H.No 16-2-741/C/8/2 & 3, Asmangadh Road, Malakpet, Hyderabad 500036",
    phone: "9912345830",
    tag: "nexa",
    map: "https://maps.app.goo.gl/3PikX2yxKMa4jL726"
  },

  {
    name: "Nexa Service – Kothapet",
    address:
      "GEM Motors, #8-96, Survey No 128/2 & 129, Tyagarajanagar Colony, Opp Omini Hospital, Hyderabad 500035",
    phone: "9912345828",
    tag: "nexa",
    map: "https://maps.app.goo.gl/drNNQ1PLj5dR4aMS7"
  },

  // ------------------------------------------
  // ⭐ COMMERCIAL
  // ------------------------------------------
  {
    name: "GEM Commercial – Bandlaguda / Suncity",
    address:
      "Plot No. 54 & 59, Survey No. 20/A, Gandhamguda, Peeramcheruvu GP, Rajendranagar Mandal, Hyderabad 500091",
    phone: "9912222582",
    tag: "commercial",
    map: "https://maps.app.goo.gl/TX7L1LgeL6h4H9Qb9"
  },

  // ------------------------------------------
  // ⭐ DRIVING SCHOOLS (7 LOCATIONS)
  // ------------------------------------------
  {
    name: "Driving School – Moosapet",
    address:
      "Green Hills Road, AGI Colony, Moosapet, Hyderabad 500018",
    phone: "9912341674",
    tag: "drivingschool",
    map: "https://maps.app.goo.gl/p5ozySiMDdDCNFmRA"
  },

  {
    name: "Driving School – Suncity",
    address:
      "Westend Colony, Peeramcheru, Hyderabad 500091",
    phone: "9912341528",
    tag: "drivingschool",
    map: "https://maps.app.goo.gl/3fqvFsemJmVdbaXj8"
  },

  {
    name: "Driving School – Madhapur",
    address:
      "100 Feet Road, Chanda Naik Nagar, Madhapur, Hyderabad 500081",
    phone: "7997994919",
    tag: "drivingschool",
    map: "https://maps.app.goo.gl/nukhD2SxqE2TdbAdA"
  },

  {
    name: "Driving School – Kondapur",
    address:
      "Opp KIMS Hospital, Hanuman Nagar, Shilpa Hills, Kondapur, Hyderabad 500084",
    phone: "7997994901",
    tag: "drivingschool",
    map: "https://maps.app.goo.gl/x6vNW8XcJ2T2bL2Q9"
  },

  {
    name: "Driving School – Manikonda",
    address:
      "459 Puppalaguda–Manikonda Main Road, Sri Ram Nagar Colony, Manikonda, Hyderabad 500089",
    phone: "9133392314",
    tag: "drivingschool",
    map: "https://maps.app.goo.gl/sw52YDojykJpMTqw5"
  },

  {
    name: "Driving School – Hydernagar",
    address:
      "Plot No. 2-11, Beside Maisamma Temple, Hydernagar, Kukatpally 500085",
    phone: "9912341526",
    tag: "drivingschool",
    map: "https://maps.app.goo.gl/m41ePpn8cE8FutEy5"
  },

  {
    name: "Driving School – Vikarabad",
    address:
      "Shivareddy Pet, Vikarabad, Telangana 501101",
    phone: "9281092462",
    tag: "drivingschool",
    map: "https://maps.app.goo.gl/JdJtVm92vSMRqfN86"
  },

  // ------------------------------------------
  // ⭐ SUZUKI SALES + BIKE SERVICE
  // ------------------------------------------
  {
    name: "Suzuki Sales – Kondapur",
    address:
      "Opp KIMS Hospital, Kondapur, Hyderabad 500084",
    phone: "7997994901",
    tag: "suzuki",
    map: ""
  },

  {
    name: "Suzuki Sales – Madinaguda",
    address:
      "Madinaguda, Hyderabad",
    phone: "9912342658",
    tag: "suzuki",
    map: ""
  },

  {
    name: "Suzuki Sales – Erragadda",
    address:
      "Erragadda, Hyderabad",
    phone: "9133392315",
    tag: "suzuki",
    map: ""
  },

  {
    name: "Suzuki Sales – Somajiguda",
    address:
      "Raj Bhavan Road, Somajiguda, Hyderabad",
    phone: "9133392314",
    tag: "suzuki",
    map: ""
  },

  {
    name: "Suzuki Sales & Service – Krishna Nagar",
    address:
      "Krishna Nagar, Yousufguda, Hyderabad",
    phone: "9133392309",
    tag: "suzuki",
    map: ""
  },

  {
    name: "Suzuki Sales – Vikarabad",
    address:
      "Shivareddy Pet, Vikarabad",
    phone: "9281092462",
    tag: "suzuki",
    map: ""
  },

  {
    name: "Suzuki Bike Service – Somajiguda",
    address: "Somajiguda, Hyderabad",
    phone: "9133392309",
    tag: "suzuki",
    map: ""
  },

  {
    name: "Suzuki Bike Service – Erragadda",
    address: "Erragadda, Hyderabad",
    phone: "9133392301",
    tag: "suzuki",
    map: ""
  },

  {
    name: "Suzuki Bike Service – Madinaguda",
    address: "Madinaguda, Hyderabad",
    phone: "991239892",
    tag: "suzuki",
    map: ""
  }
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
