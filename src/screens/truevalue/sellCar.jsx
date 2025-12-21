import { Helmet } from "react-helmet";
import Footer from "../../components/footer/Footer";
import Header from "../../components/navbar/Header";
import { Link } from "react-router-dom";
export default function SellCar() {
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
        src={require("../../assets/banners-2/Web-Banners-True-value.webp")}
        className="w-full lg:h-[550px] object-cover"
        loading="lazy"
        alt="truevalue banner"
      />

      <div className="shadow sm:px-0 px-4">
        <p className="mx-auto container py-4">
          <Link to="/">Home</Link> / Sell Old Cars
        </p>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Outer Card */}
        <div className="bg-[#fafafa] rounded-[40px] p-10 md:p-14">
          {/* Title */}
          <h2 className="text-center text-lg font-semibold mb-10">
            Enter your car details for a hassle-free experience
          </h2>

          {/* Form */}
          <form className="space-y-8">
            {/* Grid Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              {/* Name */}
              <div>
                <label className="block mb-1 font-medium">Name *</label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>

              {/* Phone */}
              <div>
                <label className="block mb-1 font-medium">Phone Number*</label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>

              {/* Email */}
              <div>
                <label className="block mb-1 font-medium">Email ID*</label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>

              {/* Car Model */}
              <div>
                <label className="block mb-1 font-medium">Car Model</label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>

              {/* Manufacturing Year */}
              <div>
                <label className="block mb-1 font-medium">
                  Manufacturing Year
                </label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>

              {/* Owner Type */}
              <div>
                <label className="block mb-1 font-medium">Owner Type*</label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>

              {/* KM Done */}
              <div>
                <label className="block mb-1 font-medium">KM Done*</label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>

              {/* City */}
              <div>
                <label className="block mb-1 font-medium">City</label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>

              {/* Registration */}
              <div>
                <label className="block mb-1 font-medium">
                  Registration No
                </label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>

              {/* Fuel Type */}
              <div>
                <label className="block mb-1 font-medium">Fuel Type</label>
                <input className="w-full h-11 border border-gray-400 rounded-md px-3" />
              </div>
            </div>

            {/* Additional Features */}
            <div>
              <label className="block mb-1 font-medium">
                Additional Features:
              </label>
              <textarea
                rows="4"
                className="w-full border border-gray-400 rounded-md px-3 py-2 resize-none"
              />
            </div>

            {/* Disclaimer */}
            <p className="text-xs text-gray-600 leading-relaxed">
              Disclaimer: I agree that by clicking the ‘Submit’ button below, I
              am explicitly soliciting a call/message from Gem Motor Pvt. Ltd.
              Please agree with the following disclaimer
            </p>

            {/* Submit */}
            <button
              type="submit"
              className="bg-[#d43c2c] text-white px-10 py-2 rounded-full text-sm font-medium"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
