import { useState, useEffect } from "react";
import Header from "../components/navbar/Header";
import Footer from "../components/footer/Footer";
import { Link, useNavigate, useParams } from "react-router-dom";
import Slider from "../components/slider/Slider";
import EnquiryForm from "../components/form/Enquiry";
import { models } from "../json";
import CurrencyFormatter from "../components/CurrencyFormatter";
import { Helmet } from "react-helmet";
import { BiDownload } from "react-icons/bi";
import CarColorSelector from "../components/colorSelector";


const Detail = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const selectedCar = models.find((item) => item.id === id);
    if (selectedCar) {
      setCar(selectedCar);
    }

    if (!selectedCar) {
      navigate("/");
    }
  }, [id, navigate]);

  return (
    <>
      <Helmet>
        <title>{car?.metaTitle}</title>
        <meta name="title" content={car?.metaTitle} />
        <meta name="description" content={car?.metaDescription} />
      </Helmet>
      <div className="bg-gray-50">
        <Header />
        <div className="max-w-screen-xl mx-auto my-10 px-5">
          <p className="font-medium text-gray-600/90 my-8">
            <Link to={"/"}>Home</Link> /&nbsp;
            <span className=" capitalize">{car?.category}</span>&nbsp;/&nbsp;
            <span className="text-red-600">{car?.name}</span>
          </p>

          <div className="flex items-center justify-between">
            <div className="mb-5 space-y-1">
              <h2 className="xl:text-4xl font-semibold ">{car?.name}</h2>
              <p>{car?.tag}</p>
            </div>
            {car && car.brochure && (
              <div className="mb-5 space-y-1">
                <a
                  href={car.brochure}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 border border-blue-600 text-blue-600 px-5 py-2 hover:bg-blue-600 hover:text-white transition-all duration-150 rounded-full"
                >
                  <BiDownload />
                  Download Brochure
                </a>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 col-span-2 space-y-10">
              {/* Slider */}
              {/* <div className="rounded-lg overflow-hidden h-[200px] md:h-[500px]">
                <Slider sliders={car?.banners} />
              </div> */}
              <div>
                <CarColorSelector colors={car?.colors} />

              </div>

              <div className="space-y-4">
                {/* Dimensions and capacity */}
                <div className="border border-gray-200 bg-white p-8 rounded-lg">
                  <h2 className="text-xl font-medium">Dimensions & Capacity</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <table className="w-full mt-5">
                      <tbody>
                        {car?.dimensions?.slice(0, 3).map((item, index) => (
                          <tr key={index}>
                            <td className="px-0 md:px-5 py-2.5">
                              {item?.title}
                            </td>
                            <td className="px-0 md:px-5 py-2.5 text-gray-900/80">
                              {item?.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <table className="w-full mt-5">
                      <tbody>
                        {car?.dimensions?.slice(3, 6).map((item, index) => (
                          <tr key={index}>
                            <td className="px-0 md:px-5 py-2.5">
                              {item?.title}
                            </td>
                            <td className="px-0 md:px-5 py-2.5 text-gray-900/80">
                              {item?.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Engine & Transmission */}
                <div className="border border-gray-200 bg-white p-8 rounded-lg">
                  <h2 className="text-xl font-medium">Engine & Tranmission</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <table className="w-full mt-5">
                      <tbody>
                        {car?.engine?.slice(0, 3).map((item, index) => (
                          <tr key={index}>
                            <td className="px-0 md:px-5 py-2.5">
                              {item?.title}
                            </td>
                            <td className="px-0 md:px-5 py-2.5 text-gray-900/80">
                              {item?.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <table className="w-full mt-5">
                      <tbody>
                        {car?.engine?.slice(3, 6).map((item, index) => (
                          <tr key={index}>
                            <td className="px-0 md:px-5 py-2.5">
                              {item?.title}
                            </td>
                            <td className="px-0 md:px-5 py-2.5 text-gray-900/80">
                              {item?.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Weight & Brakes */}
                <div className="border border-gray-200 bg-white p-8 rounded-lg">
                  <h2 className="text-xl font-medium">Weight & Brakes</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <table className="w-full mt-5">
                      <tbody>
                        {car?.weight?.slice(0, 2).map((item, index) => (
                          <tr key={index}>
                            <td className="px-0 md:px-5 py-2.5">
                              {item?.title}
                            </td>
                            <td className="px-0 md:px-5 py-2.5 text-gray-900/80">
                              {item?.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <table className="w-full mt-5">
                      <tbody>
                        {car?.weight?.slice(2, 4).map((item, index) => (
                          <tr key={index}>
                            <td className="px-0 md:px-5 py-2.5">
                              {item?.title}
                            </td>
                            <td className="px-0 md:px-5 py-2.5 text-gray-900/80">
                              {item?.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* price and enquiry form */}
            <div className="col-span-1 space-y-5">
              <div className="border border-gray-200 bg-white p-8 rounded-lg">
                <p className="text-gray-900/90 mb-2">
                  Our Price <small>starts at</small>
                </p>
                <h1 className="font-semibold text-3xl mb-5">
                  {isNaN(car?.price) || car?.price === null
                    ? "Coming Soon"
                    : CurrencyFormatter.format(car?.price)}
                  <span className="text-red-600">*</span>
                </h1>
                <a
                  href="#form"
                  className="bg-red-600 shadow text-white flex items-center justify-center font-medium w-full rounded-lg py-3"
                >
                  Buy
                </a>
              </div>

              <div className="border border-gray-200 bg-white p-8 rounded-lg">
                <EnquiryForm />
              </div>

              {car?.variants.length > 0 && (
                <div className="border border-gray-200 bg-white p-8 rounded-lg">
                  <h2 className="text-xl font-medium">Variants & Prices</h2>

                  <table className="w-full mt-5">
                    <tbody>
                      {car?.variants.map((item, index) => (
                        <tr key={index}>
                          <td className="px-0 md:px-5 py-2.5">
                            {item?.variant}
                          </td>
                          <td className="px-0 md:px-5 py-2.5 text-gray-900/80">
                            {isNaN(item?.price) || item?.price === null
                              ? "Coming Soon"
                              : CurrencyFormatter.format(item?.price)}
                            <span className="text-red-600">*</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Detail;
