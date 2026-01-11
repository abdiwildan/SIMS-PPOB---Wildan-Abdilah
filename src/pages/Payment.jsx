import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CreditCard, Check, X } from "lucide-react";

import Navbar from "../components/Navbar";
import HeaderInfo from "../components/HeaderInfo";
import api from "../services/api";
import { setUser, setBalance } from "../redux/authSlice";
import Logo from "../assets/Logo.png";

const Payment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [isLoading, setIsLoading] = useState(false);
  const [modalState, setModalState] = useState("none");

  const serviceCode = searchParams.get("code");
  const serviceName = searchParams.get("name");
  const serviceIcon = searchParams.get("icon");
  const serviceTarif = parseInt(searchParams.get("tarif") || "0");

  useEffect(() => {
    const fetchHeaderData = async () => {
      try {
        const profileRes = await api.get("/profile");
        dispatch(setUser(profileRes.data.data));
        const balanceRes = await api.get("/balance");
        dispatch(setBalance(balanceRes.data.data.balance));
      } catch (error) {
        console.error(error);
      }
    };
    fetchHeaderData();
  }, [dispatch]);

  const handlePayClick = () => {
    setModalState("confirm");
  };

  const handleConfirmPayment = async () => {
    setIsLoading(true);

    try {
      await api.post("/transaction", { service_code: serviceCode });
      const balanceRes = await api.get("/balance");
      dispatch(setBalance(balanceRes.data.data.balance));
      setModalState("success");
    } catch {
      setModalState("failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-16 mt-8">
        <HeaderInfo />
        <div>
          <p className="text-gray-500 mb-2">Pembayaran</p>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10">
              <img
                src={serviceIcon}
                alt={serviceName}
                className="w-full h-full object-contain"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-800">{serviceName}</h2>
          </div>

          <div className="w-full space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                <CreditCard size={18} />
              </div>
              <input
                type="text"
                value={serviceTarif.toLocaleString("id-ID")}
                readOnly
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-sm bg-gray-50 text-gray-600 font-medium focus:outline-none"
              />
            </div>

            <button
              onClick={handlePayClick}
              disabled={isLoading}
              className={`w-full py-3 rounded-sm font-medium text-white transition
                            ${
                              isLoading
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-primary hover:bg-red-700"
                            }`}
            >
              {isLoading ? "Sedang memproses..." : "Bayar"}
            </button>
          </div>
        </div>
      </div>
      {modalState === "confirm" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 animate-fade-in px-4">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-xs text-center flex flex-col items-center gap-4">
            <div className="mb-2">
              <img
                src={Logo}
                alt="Logo"
                className="h-16 w-auto object-contain"
              />
            </div>
            <div className="space-y-1">
              <p className="text-gray-600 text-sm">
                Beli {serviceName} senilai
              </p>
              <p className="text-2xl font-bold text-gray-900">
                Rp{serviceTarif.toLocaleString("id-ID")} ?
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full mt-4">
              <button
                onClick={handleConfirmPayment}
                className="text-primary font-bold text-sm hover:underline"
              >
                Ya, lanjutkan Bayar
              </button>
              <button
                onClick={() => setModalState("none")}
                className="text-gray-400 font-medium text-sm hover:text-gray-600"
              >
                Batalkan
              </button>
            </div>
          </div>
        </div>
      )}
      {modalState === "success" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 animate-fade-in px-4">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-xs text-center flex flex-col items-center gap-4">
            {/* Icon Hijau */}
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-2">
              <Check className="text-white" size={32} strokeWidth={3} />
            </div>
            <div className="space-y-1">
              <p className="text-gray-600 text-sm">
                Pembayaran {serviceName} sebesar
              </p>
              <p className="text-2xl font-bold text-gray-900">
                Rp{serviceTarif.toLocaleString("id-ID")}
              </p>
              <p className="text-gray-600 text-sm">berhasil!</p>
            </div>
            <div className="w-full mt-4">
              <button
                onClick={handleBackToHome}
                className="text-primary font-bold text-sm hover:underline"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        </div>
      )}
      {modalState === "failed" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 animate-fade-in px-4">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-xs text-center flex flex-col items-center gap-4">
            {/* Icon Merah */}
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-2">
              <X className="text-white" size={32} strokeWidth={3} />
            </div>
            <div className="space-y-1">
              <p className="text-gray-600 text-sm">
                Pembayaran {serviceName} sebesar
              </p>
              <p className="text-2xl font-bold text-gray-900">
                Rp{serviceTarif.toLocaleString("id-ID")}
              </p>
              <p className="text-gray-600 text-sm">gagal</p>
            </div>
            <div className="w-full mt-4">
              <button
                onClick={handleBackToHome}
                className="text-primary font-bold text-sm hover:underline"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;
