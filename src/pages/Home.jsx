import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { setUser, setBalance } from "../redux/authSlice";
import { setServices, setBanners } from "../redux/informationSlice";
import Navbar from "../components/Navbar";
import HeaderInfo from "../components/HeaderInfo";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { services, banners } = useSelector((state) => state.information);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const profileRes = await api.get("/profile");
        dispatch(setUser(profileRes.data.data));

        const balanceRes = await api.get("/balance");
        dispatch(setBalance(balanceRes.data.data.balance));

        const serviceRes = await api.get("/services");
        dispatch(setServices(serviceRes.data.data));

        const bannerRes = await api.get("/banner");
        dispatch(setBanners(bannerRes.data.data));
      } catch (error) {
        console.error("Gagal ambil data home", error);
      }
    };

    fetchAllData();
  }, [dispatch]);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || !banners || banners.length === 0) return;

    const scrollAmount = 300;

    const autoScroll = setInterval(() => {
      if (
        scrollContainer.scrollLeft + scrollContainer.clientWidth >=
        scrollContainer.scrollWidth - 10
      ) {
        scrollContainer.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollContainer.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(autoScroll);
  }, [banners]);

  return (
    <div className="min-h-screen bg-white pb-20">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-16 mt-8">
        <HeaderInfo />

        <div className="mb-12">
          <div className="grid grid-cols-3 md:grid-cols-12 gap-y-8 gap-x-4 place-items-center">
            {services?.map((item) => (
              <div
                key={item.service_code}
                className="flex flex-col items-center gap-2 cursor-pointer group"
                onClick={() =>
                  navigate(
                    `/payment?code=${item.service_code}&name=${item.service_name}&icon=${item.service_icon}&tarif=${item.service_tariff}`
                  )
                }
              >
                <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center shadow-sm border border-gray-100 group-hover:border-primary group-hover:shadow-md transition">
                  <img
                    src={item.service_icon}
                    alt={item.service_name}
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <span className="text-xs text-center font-medium text-gray-700 leading-tight">
                  {item.service_name}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-12">
          <h3 className="text-base font-bold mb-4 text-gray-800">
            Temukan promo menarik
          </h3>
          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 pb-4 snap-x scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {banners?.map((item) => (
              <div
                key={item.banner_name}
                className="snap-center flex-shrink-0 cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <img
                  src={item.banner_image}
                  alt={item.banner_name}
                  className="w-[270px] h-auto rounded-xl shadow-sm object-cover border border-gray-100"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
