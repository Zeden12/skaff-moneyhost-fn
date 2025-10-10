import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import phoneImage from "../../assets/images/Phone_image.png";

const HeroSection = () => {
  const { user } = useAuth();

  // Function to determine dashboard route based on user role
  const getDashboardRoute = () => {
    if (!user) return '/dashboard';
    
    switch (user.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'agent':
        return '/agent/dashboard';
      case 'company':
        return '/company/dashboard';
      default:
        return '/user/dashboard'; // Regular user dashboard
    }
  };

  return (
    <section className="w-full min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-gradient-to-r from-slate-600/5 to-slate-500/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-slate-700/3 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
        {/* Text Content */}
        <div className="space-y-6 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-white/80">
              Trusted by 10,000+ investors
            </span>
          </div>

          {/* Main Heading */}
          <div className="space-y-2">
            <h1 className=" text-2xl sm:text-2xl lg:text-3xl xl:text-6xl font-bold text-white leading-tight">
              Invest Smart,
              <span className="block text-white">
              with your choice,
              </span>
              Withdraw Easily.
            </h1>
            
            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Skaff Money Host helps you grow your money through verified share 
              investments and local agent withdrawals.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            {user ? (
              // Show dashboard button for authenticated users
              <Link
                to={getDashboardRoute()}
                className="group relative px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 active:scale-95 text-sm sm:text-base"
              >
                <span className="relative z-10">Go to Dashboard</span>
                <div className="absolute inset-0 bg-blue-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            ) : (
              // Show signup/login buttons for non-authenticated users
              <>
                <Link
                  to="/auth/signup"
                  className="group relative px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-white/20 active:scale-95 text-sm sm:text-base"
                >
                  <span className="relative z-10">Get Started</span>
                  <div className="absolute inset-0 bg-slate-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                
                <Link
                  to="/auth/login"
                  className="group px-6 py-3 bg-slate-800/50 backdrop-blur-sm border border-slate-600 rounded-lg font-semibold text-white transition-all duration-300 hover:bg-slate-700/50 hover:scale-105 active:scale-95 text-sm sm:text-base"
                >
                  <span>Log In</span>
                </Link>
              </>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-600/50 max-w-sm mx-auto lg:mx-0">
            <div className="text-center lg:text-left">
              <div className="text-xl font-bold text-white">RWF 50M+</div>
              <div className="text-xs text-slate-400">Assets Managed</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-xl font-bold text-white">24/7</div>
              <div className="text-xs text-slate-400">Support</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-xl font-bold text-white">99.9%</div>
              <div className="text-xs text-slate-400">Uptime</div>
            </div>
          </div>
        </div>

        {/* Phone Image */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative">
            {/* Floating Phone Container */}
            <div className="relative w-56 sm:w-64 md:w-72 lg:w-80">
              <img
                src={phoneImage}
                alt="Skaff Money Host App Screenshot"
                className="w-full h-auto object-cover rounded-[2rem] shadow-2xl shadow-black/50 relative z-10 border-4 border-slate-600/20"
              />
              
              {/* Background Glow */}
              <div className="absolute -inset-3 bg-slate-600/20 rounded-[2.5rem] blur-lg"></div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-slate-500/80 backdrop-blur-sm rounded-xl rotate-12 animate-float border border-slate-400/30"></div>
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-slate-400/80 backdrop-blur-sm rounded-xl -rotate-12 animate-float animation-delay-2000 border border-slate-300/30"></div>
            </div>

            {/* Grid Pattern */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-600/5 to-slate-500/5 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-white/20 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-white/25 rounded-full animate-pulse delay-500"></div>
      </div>
    </section>
  );
};

export default HeroSection;