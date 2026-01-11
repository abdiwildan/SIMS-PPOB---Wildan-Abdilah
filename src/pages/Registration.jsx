import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AtSign, Lock, User } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import api from "../services/api";
import Input from "../components/Input";
import Logo from "../assets/Logo.png";
import Illustrasi from "../assets/IllustrasiLogin.png";

const Registration = () => {
  const [formData, setFormData] = useState({
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    confirm_password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [passwordMismatch, setPasswordMismatch] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === "password" || e.target.name === "confirm_password") {
      setPasswordMismatch(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setPasswordMismatch(false);

    if (formData.password !== formData.confirm_password) {
      setPasswordMismatch(true);
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        email: formData.email,
        first_name: formData.first_name,
        last_name: formData.last_name,
        password: formData.password,
      };

      await api.post("/registration", payload);
      toast.success("Registrasi Berhasil! Silakan Login.");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Gagal Registrasi");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // FIX: Layout dikunci h-screen
    <div className="flex h-screen w-full overflow-hidden bg-white">
      <ToastContainer position="top-center" />

      {/* KIRI: Form (Scrollable internal) */}
      <div className="w-full md:w-1/2 h-full flex flex-col justify-center items-center p-8 overflow-y-auto">
        <div className="w-full max-w-md py-4">
          <div className="text-center mb-8">
            <div className="flex justify-center items-center gap-2 mb-6">
              <img src={Logo} alt="Logo" className="h-8" />
              <h2 className="text-xl font-bold">SIMS PPOB</h2>
            </div>
            <h1 className="text-2xl font-bold mb-8 w-3/4 mx-auto leading-tight">
              Lengkapi data untuk membuat akun
            </h1>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <Input
              type="email"
              name="email"
              placeholder="masukkan email anda"
              icon={AtSign}
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Input
              type="text"
              name="first_name"
              placeholder="nama depan"
              icon={User}
              value={formData.first_name}
              onChange={handleChange}
              required
            />
            <Input
              type="text"
              name="last_name"
              placeholder="nama belakang"
              icon={User}
              value={formData.last_name}
              onChange={handleChange}
              required
            />
            <Input
              type="password"
              name="password"
              placeholder="buat password"
              icon={Lock}
              value={formData.password}
              onChange={handleChange}
              required
            />

            <div>
              <Input
                type="password"
                name="confirm_password"
                placeholder="konfirmasi password"
                icon={Lock}
                value={formData.confirm_password}
                onChange={handleChange}
                isError={passwordMismatch}
                required
              />
              {passwordMismatch && (
                <p className="text-primary text-xs mt-1 text-right">
                  password tidak sama
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || passwordMismatch}
              className={`w-full bg-primary text-white py-3 rounded-sm font-medium mt-8 transition
                ${
                  isLoading || passwordMismatch
                    ? "opacity-50"
                    : "hover:bg-red-700"
                }`}
            >
              {isLoading ? "Loading..." : "Registrasi"}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-grey">
            sudah punya akun? login{" "}
            <Link to="/login" className="text-primary font-bold">
              di sini
            </Link>
          </p>
        </div>
      </div>

      {/* KANAN: Image Full Height */}
      <div className="hidden md:block w-1/2 h-full">
        <img
          src={Illustrasi}
          alt="Register"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
};

export default Registration;
