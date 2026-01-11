import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CreditCard, Check, X } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "../components/Navbar";
import HeaderInfo from "../components/HeaderInfo";
import api from "../services/api";
import { setUser, setBalance } from "../redux/authSlice";
import Logo from "../assets/Logo.png";

const TopUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [nominal, setNominal] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [modalState, setModalState] = useState("none");

  const presets = [10000, 20000, 50000, 100000, 250000, 500000];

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

  const handleChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setNominal(value ? parseInt(value, 10) : "");
  };

  const handlePresetClick = (amount) => {
    setNominal(amount);
  };

  const isButtonDisabled = !nominal || nominal <= 0 || isLoading;

  const handleTopUpClick = () => {
    if (nominal < 10000) {
      toast.error("Minimal Top Up Rp10.000");
      return;
    }
    if (nominal > 1000000) {
      toast.error("Maksimal Top Up Rp1.000.000");
      return;
    }
    setModalState("confirm");
  };

  const handleConfirmTopUp = async () => {
    setModalState("none");
    setIsLoading(true);

    try {
      await api.post("/topup", { top_up_amount: nominal });
      const balanceRes = await api.get("/balance");
      dispatch(setBalance(balanceRes.data.data.balance));

      setModalState("success");
    } catch (error) {
      console.log(error);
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
      <ToastContainer position="top-center" />

      <div className="max-w-7xl mx-auto px-4 md:px-16 mt-8">
        <HeaderInfo />
        <div className="mb-10">
          <p className="text-gray-500 text-lg">Silahkan masukan</p>
          <h2 className="text-3xl font-bold text-gray-900">Nominal Top Up</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-7/12 space-y-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <CreditCard size={18} />
              </div>
              <input
                type="text"
                placeholder="masukan nominal Top Up"
                value={nominal ? nominal.toLocaleString("id-ID") : ""}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-primary transition"
              />
            </div>

            <button
              onClick={handleTopUpClick}
              disabled={isButtonDisabled}
              className={`w-full py-3 rounded-sm font-medium text-white transition
                        ${
                          isButtonDisabled
                            ? "bg-gray-300 cursor-not-allowed"
                            : "bg-primary hover:bg-red-700"
                        }`}
            >
              {isLoading ? "Memproses..." : "Top Up"}
            </button>
          </div>

          <div className="w-full md:w-5/12">
            <div className="grid grid-cols-3 gap-4">
              {presets.map((amount) => (
                <button
                  key={amount}
                  onClick={() => handlePresetClick(amount)}
                  className={`py-3 border rounded-sm font-medium text-sm transition
                                ${
                                  nominal === amount
                                    ? "border-primary text-primary bg-red-50"
                                    : "border-gray-300 text-gray-600 hover:border-gray-400 bg-white"
                                }`}
                >
                  Rp{amount.toLocaleString("id-ID")}
                </button>
              ))}
            </div>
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
                Anda yakin untuk Top Up sebesar
              </p>
              <p className="text-2xl font-bold text-gray-900">
                Rp{nominal.toLocaleString("id-ID")} ?
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full mt-4">
              <button
                onClick={handleConfirmTopUp}
                className="text-primary font-bold text-sm hover:underline"
              >
                Ya, lanjutkan Top Up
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
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-2">
              <Check className="text-white" size={32} strokeWidth={3} />
            </div>
            <div className="space-y-1">
              <p className="text-gray-600 text-sm">Top Up sebesar</p>
              <p className="text-2xl font-bold text-gray-900">
                Rp{nominal.toLocaleString("id-ID")}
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
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-2">
              <X className="text-white" size={32} strokeWidth={3} />
            </div>
            <div className="space-y-1">
              <p className="text-gray-600 text-sm">Top Up sebesar</p>
              <p className="text-2xl font-bold text-gray-900">
                Rp{nominal.toLocaleString("id-ID")}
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

export default TopUp;
