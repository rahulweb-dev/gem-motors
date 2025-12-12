import { Link } from "react-router-dom";
import Footer from "../../components/footer/Footer";
import Header from "../../components/navbar/Header";
import { useState } from "react";
import { CgSpinner } from "react-icons/cg";

const DrivingSchool = () => {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const pattern = /^[6-9][0-9]{6,9}$/;
  if (phone !== "" && phone.length === 10 && !pattern.test(phone)) {
  }

  function handleSubmit(e) {
    setLoading(false);
  }

  return (
    <div>
      <Header />
      <img
        src={require("../../assets/banners-2/Web-Banners-Driving-School.webp")}
        loading="lazy"
        className="w-full lg:h-[550px] object-cover"
        alt="inusrance banner"
      />
      <div className="shadow sm:px-0 px-4">
        <p className="mx-auto container py-4">
          <Link to="/">Home</Link> / Driving School
        </p>
      </div>
      <div className="container   rounded-lg p-5 mx-auto my-10 px-5">
        <p className="text-red-500  font-semibold text-2xl">
          Please contact us for Driving School Enquiries
        </p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-6">

  {/* GRID FIELDS */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    {/* NAME */}
    <div className="flex flex-col">
      <label className="text-sm font-medium text-gray-700 mb-2">
        Name <span className="text-red-500">*</span>
      </label>
      <input
        type="text"
        required
        onChange={(e) => setName(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                   text-gray-700 text-sm shadow-sm
                   focus:ring-2 focus:ring-red-400 focus:outline-none"
      />
    </div>

    {/* EMAIL */}
    <div className="flex flex-col">
      <label className="text-sm font-medium text-gray-700 mb-2">
        Email
      </label>
      <input
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                   text-gray-700 text-sm shadow-sm
                   focus:ring-2 focus:ring-red-400 focus:outline-none"
      />
    </div>

    {/* PHONE */}
    <div className="flex flex-col">
      <label className="text-sm font-medium text-gray-700 mb-2">
        Phone <span className="text-red-500">*</span>
      </label>
      <input
        type="text"
        maxLength="10"
        minLength="10"
        required
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value.replace(/[^0-9]/g, ""))
        }
        className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                   text-gray-700 text-sm shadow-sm
                   focus:ring-2 focus:ring-red-400 focus:outline-none"
      />

      {phone.length === 10 && !pattern.test(phone) && (
        <p className="text-red-500 text-xs mt-1">
          Phone number is invalid
        </p>
      )}
    </div>

    {/* MESSAGE */}
    <div className="flex flex-col">
      <label className="text-sm font-medium text-gray-700 mb-2">
        Message <span className="text-red-500">*</span>
      </label>
      <textarea
        required
        onChange={(e) => setMessage(e.target.value)}
        rows="3"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                   text-gray-700 text-sm shadow-sm
                   focus:ring-2 focus:ring-red-400 focus:outline-none"
      ></textarea>
    </div>

  </div>

  {/* DISCLAIMER TEXT */}
  <p className="text-gray-700 text-sm leading-relaxed">
    <span className="font-semibold text-black">Disclaimer:</span>  
    I agree that by clicking the ‘Submit’ button below, I am explicitly
    soliciting a call / message from Gem Motor Pvt. Ltd or its Representatives
    on my mobile.
  </p>

  {/* DISCLAIMER CHECKBOX */}
  <div className="flex items-start gap-2">
    <input
      id="disclaimer"
      name="disclaimer"
      type="checkbox"
      required
      className="h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-400"
    />
    <label htmlFor="disclaimer" className="text-sm text-gray-700">
      Please agree with the above disclaimer.
    </label>
  </div>

  {/* SUBMIT BUTTON */}
  <button
    type="submit"
    disabled={!pattern.test(phone) || phone.length !== 10}
    className={`w-full md:w-auto px-8 py-3 text-white rounded-lg text-sm font-semibold
                transition-all flex items-center justify-center
                ${
                  !pattern.test(phone) || phone.length !== 10
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700"
                }`}
  >
    {loading ? (
      <div className="flex items-center gap-2">
        <CgSpinner className="animate-spin h-5 w-5" />
        Loading...
      </div>
    ) : (
      "Submit"
    )}
  </button>

</form>

      </div>
      <Footer />
    </div>
  );
};

export default DrivingSchool;
