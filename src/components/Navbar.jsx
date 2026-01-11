import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/Logo.png";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path
      ? "text-primary font-bold"
      : "text-gray-900 font-medium";
  };

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-16 flex justify-between items-center h-16">
        <Link to="/" className="flex items-center gap-2">
          <img src={Logo} alt="SIMS PPOB" className="h-6 w-auto" />
          <span className="text-lg font-bold text-gray-800">SIMS PPOB</span>
        </Link>

        <div className="flex gap-8 md:gap-12 text-sm md:text-base">
          <Link to="/topup" className={isActive("/topup")}>
            Top Up
          </Link>
          <Link to="/transaction" className={isActive("/transaction")}>
            Transaction
          </Link>
          <Link to="/profile" className={isActive("/profile")}>
            Akun
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
