import { useState } from "react";
import { useSelector } from "react-redux";
import { Eye, EyeOff } from "lucide-react";
import DefaultProfile from "../assets/Profile Photo.png";
import BackgroundSaldo from "../assets/Background Saldo.png";

const HeaderInfo = () => {
  const { user, balance } = useSelector((state) => state.auth);
  const [showBalance, setShowBalance] = useState(false);

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
      <div className="w-full md:w-5/12 flex flex-col items-center md:items-start text-center md:text-left">
        <img
          src={
            user?.profile_image && !user.profile_image.includes("null")
              ? user.profile_image
              : DefaultProfile
          }
          alt="Profile"
          className="w-20 h-20 rounded-full object-cover mb-4 border border-gray-200"
          onError={(e) => {
            e.target.src = DefaultProfile;
          }}
        />
        <p className="text-lg text-gray-500">Selamat datang,</p>
        <h1 className="text-3xl font-bold text-gray-900 mt-1 capitalize">
          {user?.first_name} {user?.last_name}
        </h1>
      </div>

      <div className="w-full md:w-7/12 rounded-2xl p-7 text-white shadow-xl relative overflow-hidden">
        <img
          src={BackgroundSaldo}
          alt="Saldo Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="relative z-10">
          <p className="text-base font-medium mb-3">Saldo anda</p>
          <div className="text-4xl font-bold mb-5">
            Rp {showBalance ? balance?.toLocaleString("id-ID") || 0 : "•••••••"}
          </div>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="flex items-center gap-2 text-sm font-medium opacity-90 hover:opacity-100 transition"
          >
            {showBalance ? (
              <span className="text-xs"> Tutup Saldo</span>
            ) : (
              <span className="text-xs">Lihat Saldo</span>
            )}
            {showBalance ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>

        <div className="absolute top-4 right-0 w-24 h-24 bg-red-400/30 rounded-full blur-xl"></div>
        <div className="absolute -bottom-4 left-20 w-16 h-16 bg-red-400/30 rounded-full blur-xl"></div>
      </div>
    </div>
  );
};

export default HeaderInfo;
