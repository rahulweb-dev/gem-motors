import { Helmet } from "react-helmet";
import Banner from "../components/banner/Banner";
import { ChannelCard } from "../components/channel-card";
import Footer from "../components/footer/Footer";
import Header from "../components/navbar/Header";
import { OurServices } from "../components/our-services";
import { Testimonials } from "../components/testimonials";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import productBanner from "../assets/banners-2/Product-of-the-month-Arena.webp";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";

import banner from "../assets/banners-2/Product-of-the-month.webp";
import Achievements from "../components/Achievements";
import Channels from "../components/Channels";
const Home = () => {
  return (
    <div className="">
      <Helmet>
        <title>Maruti Suzuki Car Dealers in Hyderabad | Gem Maruti</title>
        <meta
          name="title"
          content="Maruti Suzuki Car Dealers in Hyderabad | Gem Maruti"
        />
        <meta
          name="description"
          content="Maruti Suzuki Car Dealers in Hyderabad. Gem Maruti is one of the top leading Maruti Car delaer in Hyderabad & Secunderabad. Visit now"
        />
      </Helmet>
      <Header />
      <div className="mb-20">
        <Banner />
      </div>

      <div className="max-w-screen-xl space-y-24 mx-auto px-5 ">
        <Channels />
        {/* our services  */}
        <OurServices />

        {/* our services end */}
        <Testimonials />
        <Achievements />
      </div>

      <div className="max-w-screen-xl my-10 mx-auto relative">
        <Swiper
          spaceBetween={20}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          loop={true}
          navigation={true}
          modules={[Autoplay, Navigation]}
          className="rounded"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <Link to="/vehicles/grandvitara">
              <img
                src={banner}
                alt="Grand Vitara Banner"
                className="w-full object-cover rounded h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] xl:h-[550px]"
              />
            </Link>
          </SwiperSlide>

          {/* Duplicate slide if needed */}
          <SwiperSlide>
            <Link to="/vehicles/victoris">
              <img
                src={productBanner}
                alt="victoris"
                className="w-full object-cover rounded h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] xl:h-[550px]"
              />
            </Link>
          </SwiperSlide>
        </Swiper>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
