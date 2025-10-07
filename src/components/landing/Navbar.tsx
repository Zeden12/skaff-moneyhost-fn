import { Link } from "react-router-dom";
import skaffLogo from "../../assets/images/skaff-logo.jpeg";

const Navbar = () => {
  return (
    <nav className="w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center group">
            <div className="relative">
              <img
                src={skaffLogo}
                alt="Skaff Money Host Logo"
                className="h-8 w-8 md:h-10 md:w-10 object-contain rounded-lg transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-white/10 rounded-lg blur-sm group-hover:blur-md transition-all duration-300"></div>
            </div>
            {/* Hide text on mobile, show on md+ */}
            <span className="ml-3 text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent hidden md:inline">
              Skaff Money Host
            </span>
          </Link>

          {/* Auth Buttons: hide on mobile, show on md+ */}
          <div className="flex items-center space-x-3">
            <Link
              to="/auth/login"
              className="px-4 py-2.5 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-slate-600 font-semibold text-white text-sm transition-all duration-200 hover:bg-slate-700/50 hover:border-slate-500 hover:scale-105 active:scale-95"
            >
              Log In
            </Link>
            <Link
              to="/auth/signup"
              className="px-4 py-2.5 rounded-lg bg-white text-slate-900 font-semibold text-sm transition-all duration-200 hover:bg-slate-200 hover:scale-105 active:scale-95 shadow-lg shadow-black/20"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
