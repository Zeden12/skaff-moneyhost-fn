import { Link, useLocation } from "react-router-dom";
import { HelpCircle } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import skaffLogo from "../../assets/images/skaff-logo.jpeg";

const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const isAuthPage = location.pathname.startsWith("/auth");

  const getDashboardRoute = () => {
    if (!user) return "/dashboard";

    switch (user.role) {
      case "admin":
        return "/admin/dashboard";
      case "agent":
        return "/agent/dashboard";
      case "company":
        return "/company/dashboard";
      default:
        return "/user/dashboard";
    }
  };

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
            <span className="ml-3 text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent hidden md:inline">
              Skaff Money Host
            </span>
          </Link>

          <div className="flex items-center space-x-3">
            {user ? (
              <Link
                to={getDashboardRoute()}
                className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/25"
              >
                Go to Dashboard
              </Link>
            ) : isAuthPage ? (
              <Link
                to="/"
                className="px-4 py-2.5 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-slate-600 font-semibold text-white text-sm transition-all duration-200 hover:bg-slate-700/50 hover:border-slate-500 hover:scale-105 active:scale-95"
              >
                Back to Home
              </Link>
            ) : (
              <>
                <Link
                  to="/support"
                  className="px-3 py-2 rounded-lg text-sm text-white/90 hover:text-white/100 flex items-center gap-2 border border-transparent hover:bg-slate-800/40 transition-colors"
                >
                  <HelpCircle className="w-4 h-4" />
                  Support
                </Link>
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
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
