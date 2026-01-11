import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { AtSign, Lock, X } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import api from "../services/api";
import { setToken } from "../redux/authSlice";
import Input from "../components/Input";
import Logo from "../assets/Logo.png";
import Illustrasi from "../assets/IllustrasiLogin.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPasswordError, setIsPasswordError] = useState(false);
  const [bottomAlertError, setBottomAlertError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const resetErrors = () => {
    setIsPasswordError(false);
    setBottomAlertError();
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    resetErrors();

    if (!email || !password) {
      toast.error("Email dan password wajib diisi");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/login", { email, password });
      const { token } = response.data.data;
      dispatch(setToken(token));
      toast.success("Login berhasil!");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Terjadi kesalahan";
      if (
        errorMessage.toLowerCase().includes("password") ||
        errorMessage.toLowerCase().includes("salah")
      ) {
        setIsPasswordError(true);
        setBottomAlertError("password yang anda masukan salah");
        setPassword("");
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      <ToastContainer position="top-center" autoClose={3000} />
      <div className="relative w-full md:w-1/2 h-full flex flex-col justify-center items-center p-8 md:p-12 overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <div className="flex justify-center items-center gap-2 mb-6">
              <img src={Logo} alt="Logo" className="h-8 w-auto" />
              <h2 className="text-xl font-bold">SIMS PPOB</h2>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-8 w-3/4 mx-auto leading-tight">
              Masuk atau buat akun untuk memulai
            </h1>
          </div>
          <form onSubmit={handleLogin}>
            <Input
              type="email"
              placeholder="masukan email anda"
              icon={AtSign}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                resetErrors();
              }}
            />
            <Input
              type="password"
              placeholder="masukan password anda"
              icon={Lock}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                resetErrors();
              }}
              isError={isPasswordError}
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-primary text-white py-3 rounded-sm font-medium transition duration-300
                                ${
                                  loading
                                    ? "opacity-70 cursor-not-allowed"
                                    : "hover:bg-red-700"
                                }`}
            >
              {loading ? "Sedang memproses..." : "Masuk"}
            </button>
          </form>
          <p className="text-center mt-8 text-sm text-grey">
            belum punya akun? registrasi
            <Link
              to="/registration"
              className="text-primary font-bold hover:underline ml-1"
            >
              di sini
            </Link>
          </p>
        </div>
        {bottomAlertError && (
          <div className="absolute bottom-10 left-0 w-full px-8 md:px-12">
            <div className="w-full bg-[#FFF1F0] text-primary px-4 py-2 rounded-sm flex justify-between items-center text-xs font-medium animate-fade-in transition-all shadow-sm">
              <span>{bottomAlertError}</span>
              <button
                onClick={resetErrors}
                className="focus:outline-none hover:text-red-800"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="hidden md:block w-1/2 h-full">
        <img
          src={Illustrasi}
          alt="Login Illustration"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
};

export default Login;
