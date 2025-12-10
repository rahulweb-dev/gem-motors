import React, { useState } from "react";
import { CgSpinner } from "react-icons/cg";
import { Link, useNavigate } from "react-router-dom";
import Header from "../../components/navbar/Header";
import Footer from "../../components/footer/Footer";
import { Helmet } from "react-helmet";
// import { toast } from "react-toastify";
// import { addDoc, collection } from "firebase/firestore";
// import { db } from "../firebase";

function Truevalue() {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [model, setModel] = useState("");
  const [loading, setLoading] = useState(false);

  const pattern = /^[6-9][0-9]{6,9}$/;
  if (phone !== "" && phone.length === 10 && !pattern.test(phone)) {
    // toast.error("Enter valid phone number", {
    //   theme: "colored",
    // });
  }

  let navigate = useNavigate();

  const today = new Date();
  var date =
    today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
  var time =
    today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
  var dateTime = date + " " + time;

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    // if (name !== "" && phone !== "") {
    //   const dataCollectionRef = collection(db, "ptruevalues");
    //   try {
    //     await addDoc(dataCollectionRef, {
    //       name: name,
    //       email: email,
    //       phone: phone,
    //       model: model,
    //       timestamp: dateTime,
    //     });
    //     navigate("/thank-you");
    //   } catch (error) {
    //     toast.error("Something went wrong");
    //   }
    // }
    setLoading(false);
  }

  return (
    <>
      <Helmet>
        <title>
          Maruti Suzuki True Value in Hyderabad | Buy & Sell Certified Used Cars
          in Hyderabad
        </title>
        <meta
          name="title"
          content="Maruti Suzuki True Value in Hyderabad | Buy & Sell Certified Used Cars in Hyderabad"
        />
        <meta
          name="description"
          content="Maruti Suzuki True Value Showroom in Hyderabad. Buy & Sell used cars in Hyderabad. Gem Maruti offers best deals on Certified used cars. Sell your used car at Gem Maruti True Value & get best price ."
        />
      </Helmet>
      <Header />
      <img
        src={require("../../assets/banners/truevalue.jpg")}
        className="w-full lg:h-[550px] object-cover"
        loading="lazy"
        alt="inusrance banner"
      />
      <div className="shadow sm:px-0 px-4">
        <p className="mx-auto container py-4">
          <Link to="/">Home</Link> / Truevalue
        </p>
      </div>
      <div className="container mx-auto py-16 px-5">
        <p className="text-red-500 font-semibold text-2xl">
          Sell or Buy Car by Contacting Us
        </p>
        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <div className="grid lg:grid-cols-2 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                className="border h-10 outline-none px-3 rounded-md w-full focus:ring-purple-500 focus:border-purple-500"
                type="text"
                required
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                className="border h-10 outline-none px-3 rounded-md w-full focus:ring-purple-500 focus:border-purple-500"
                type="text"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone <span className="text-red-500">*</span>
              </label>
              <input
                className="border h-10 outline-none px-3 rounded-md w-full focus:ring-purple-500 focus:border-purple-500"
                type="text"
                maxLength="10"
                minLength="10"
                required
                value={phone}
                onChange={(e) =>
                  setPhone(
                    e.target.value.replace(/[^1-9 ]/g, "") &&
                      e.target.value.replace(/ /g, "")
                  )
                }
              />
              {!pattern.test(phone) && phone.length === 10 ? (
                <small className="text-red-500">phone number is invalid</small>
              ) : (
                ""
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Model <span className="text-red-500">*</span>
              </label>
              <input
                required
                onChange={(e) => setModel(e.target.value)}
                className="block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
              />
            </div>
          </div>
          <p className="text-gray-700">
            <span className="text-black font-bold">Disclaimer</span>: I agree
            that by clicking the ‘Submit’ button below, I am explicitly
            soliciting a call / Message from Gem Motor Pvt. Ltd or its
            Representatives on my ‘Mobile’
          </p>
          <div className="flex items-start">
            <input
              id="disclaimer"
              name="disclaimer"
              type="checkbox"
              className="h-4 w-4 rounded"
            />
            <div className="ml-2 text-sm">
              <label htmlFor="disclaimer" className="font-medium text-gray-700">
                Please Agree with Following Disclaimer
              </label>
            </div>
          </div>
          <button
            className="bg-purple-800 hover:bg-red-500 duration-500 text-white rounded py-2.5 px-5"
            type="submit"
            disabled={pattern.test(phone) && phone.length === 10 ? false : true}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <CgSpinner className="animate-spin h-5 mr-2 text-white w-5" />
                Loading
              </div>
            ) : (
              "Submit"
            )}
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Truevalue;
