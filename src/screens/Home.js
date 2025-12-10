import { Helmet } from "react-helmet";
import Banner from "../components/banner/Banner";
import { ChannelCard } from "../components/channel-card";
import Footer from "../components/footer/Footer";
import Header from "../components/navbar/Header";
import { OurServices } from "../components/our-services";
import { Testimonials } from "../components/testimonials";
import CountUp from "react-countup";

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
      <Banner />

      <div className="max-w-screen-xl my-10 mx-auto px-5">
        {/* channels */}
        <h3 className="xl:text-3xl md:text-xl text-lg text-center font-bold">
          Explore our channels
        </h3>
        <div className="bg-red-600 h-1 rounded-full w-20 mx-auto my-1"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mt-5">
          <ChannelCard
            image={require("../assets/channels/arena.png")}
            title="Arena"
            url="/channels/arena"
          />

          <ChannelCard
            image={require("../assets/channels/nexa.jpg")}
            title="Nexa"
            url="/channels/nexa"
          />

          <ChannelCard
            image={require("../assets/channels/goods.png")}
            title="Commercial"
            url="/channels/commercial"
          />

          <ChannelCard
            image={require("../assets/channels/truevalue.png")}
            title="Truevalue"
            url="/truevalue"
          />
        </div>
        {/* channels end */}

        {/* our services  */}
        <OurServices />
        {/* our services end */}
        <Testimonials />
      </div>
      <div className="bg-gray-100 py-16 px-5">
        <div className="max-w-screen-xl mx-auto px-5">
          <h3 className="xl:text-3xl md:text-xl text-lg font-bold text-center">
            Our Achievements
          </h3>
          <div className="bg-red-600 h-1 rounded-full w-20 mx-auto my-1"></div>
          <div className="grid grid-cols-1 mt-10 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-lg bg-white">
              <h3 className="text-4xl font-semibold ">
                <CountUp duration={5} end={1200} />+
              </h3>
              <div className="flex items-center justify-start gap-2">
                <div className="bg-red-600 h-2 rounded-full w-2 my-1"></div>
                <span className="text-black/60 font-serif">Cars Sold</span>
              </div>
            </div>

            <div className="p-5 rounded-lg bg-white">
              <h3 className="text-4xl font-semibold ">
                <CountUp duration={5} end={1493} />+
              </h3>
              <div className="flex items-center justify-start gap-2">
                <div className="bg-red-600 h-2 rounded-full w-2 my-1"></div>
                <span className="text-black/60 font-serif">Cars Serviced</span>
              </div>
            </div>

            <div className="p-5 bg-white rounded-lg">
              <h3 className="text-4xl font-semibold ">
                <CountUp duration={5} end={1299} />+
              </h3>
              <div className="flex items-center justify-start gap-2">
                <div className="bg-red-600 h-2 rounded-full w-2 my-1"></div>
                <span className="text-black/60 font-serif">
                  Happy customers
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-screen-xl my-10 mx-auto">
        <img
          src="https://www.saboomaruti.in/static/media/Website_Tile_Maruti_Suzuki_Service_diwali_offer_with_Saboo_RKS_Motor_October_Service.3c2d2504e2dec42b733e.webp"
          alt="banner"
          className="w-full object-cover rounded h-96"
        />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
