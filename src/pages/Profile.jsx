import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AtSign, User, Pen } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "../components/Navbar";
import api from "../services/api";
import { setUser, logout } from "../redux/authSlice";
import DefaultProfile from "../assets/Profile Photo.png";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: "",
    first_name: "",
    last_name: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/profile");
        const data = response.data.data;
        dispatch(setUser(data));
      } catch (error) {
        console.error("Gagal ambil profile", error);
      }
    };
    fetchProfile();
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setFormData({
        email: user.email || "",
        first_name: user.first_name || "",
        last_name: user.last_name || "",
      });
    }
  }, [user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await api.put("/profile/update", {
        email: formData.email,
        first_name: formData.first_name,
        last_name: formData.last_name,
      });

      toast.success("Profile berhasil diupdate!");
      setIsEditing(false);

      const freshProfile = await api.get("/profile");
      dispatch(setUser(freshProfile.data.data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Gagal update profile");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 100 * 1024) {
      toast.warning("Ukuran gambar max 100KB");
      return;
    }

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      toast.error("Format harus JPG atau PNG");
      return;
    }

    const formDataImage = new FormData();
    formDataImage.append("file", file);

    try {
      await api.put("/profile/image", formDataImage, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Foto profil berhasil diupdate!");
      const freshProfile = await api.get("/profile");
      dispatch(setUser(freshProfile.data.data));
    } catch {
      toast.error("Gagal upload gambar");
    }
  };

  const handleLogout = (e) => {
    if (e) e.preventDefault();
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <Navbar />
      <ToastContainer position="top-center" />

      <div className="max-w-2xl mx-auto px-4 mt-8 flex flex-col items-center">
        {/* === FOTO PROFIL === */}
        <div className="relative mb-6">
          <div className="w-32 h-32 rounded-full border border-gray-200 overflow-hidden">
            <img
              src={
                user?.profile_image && !user.profile_image.includes("null")
                  ? user.profile_image
                  : DefaultProfile
              }
              alt="Profile"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = DefaultProfile;
              }}
            />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              fileInputRef.current.click();
            }}
            className="absolute bottom-0 right-0 bg-white border border-gray-300 p-2 rounded-full shadow-sm hover:bg-gray-50 transition"
          >
            <Pen size={14} className="text-gray-900" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/png, image/jpeg"
            onChange={handleImageChange}
          />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-10 capitalize">
          {formData.first_name} {formData.last_name}
        </h2>
        <form onSubmit={handleUpdateProfile} className="w-full space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <AtSign size={18} className="text-gray-400" />
              </div>
              <input
                type="email"
                value={formData.email || ""}
                disabled={!isEditing}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className={`w-full pl-10 pr-4 py-3 border rounded-sm font-medium focus:outline-none transition
                            ${
                              isEditing
                                ? "border-gray-300 focus:border-primary bg-white text-gray-900"
                                : "border-gray-300 bg-white text-gray-900"
                            }`}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Nama Depan
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                value={formData.first_name}
                disabled={!isEditing}
                onChange={(e) =>
                  setFormData({ ...formData, first_name: e.target.value })
                }
                className={`w-full pl-10 pr-4 py-3 border rounded-sm font-medium focus:outline-none transition
                            ${
                              isEditing
                                ? "border-gray-300 focus:border-primary bg-white text-gray-900"
                                : "border-gray-300 bg-white text-gray-900"
                            }`}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Nama Belakang
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                value={formData.last_name}
                disabled={!isEditing}
                onChange={(e) =>
                  setFormData({ ...formData, last_name: e.target.value })
                }
                className={`w-full pl-10 pr-4 py-3 border rounded-sm font-medium focus:outline-none transition
                            ${
                              isEditing
                                ? "border-gray-300 focus:border-primary bg-white text-gray-900"
                                : "border-gray-300 bg-white text-gray-900"
                            }`}
              />
            </div>
          </div>
          <div className="pt-4 space-y-4">
            {isEditing ? (
              <>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary text-white py-3 rounded-sm font-bold hover:bg-red-700 transition"
                >
                  {isLoading ? "Menyimpan..." : "Simpan"}
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsEditing(false);
                    setFormData({
                      email: user.email,
                      first_name: user.first_name,
                      last_name: user.last_name,
                    });
                  }}
                  className="w-full bg-white border border-primary text-primary py-3 rounded-sm font-bold hover:bg-red-50 transition"
                >
                  Batalkan
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsEditing(true);
                  }}
                  className="w-full bg-primary text-white py-3 rounded-sm font-bold hover:bg-red-700 transition"
                >
                  Edit Profil
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full bg-white border border-primary text-primary py-3 rounded-sm font-bold hover:bg-red-50 transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
