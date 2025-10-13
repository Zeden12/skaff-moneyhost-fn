import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";
import type { CompanyWeWorkWith } from "../../types/CompanyWeWorkWith";

const companies: CompanyWeWorkWith[] = [
  { name: "Skaff Devnex", logo: "/images/companies/skaff-devnex.jpeg" },
  { name: "Skaff capture", logo: "/images/companies/skaff-capture.jpeg" },
  { name: "Skaff Films", logo: "/images/companies/skaff-films.jpeg" },
  { name: "Skaff Academy", logo: "/images/companies/skaff-academy.jpeg" },
  { name: "Skaff Core Graphix",logo: "/images/companies/skaff-core-graphix.jpeg" },
  {
    name: "Skaff Arch Construct",
    logo: "/images/companies/skaff-arch-construct.jpeg",
  },
  { name: "Skaff Arch", logo: "/images/companies/skaff-arch.jpeg" },
  { name: "Skaff Industry", logo: "/images/companies/skaff-industry.jpeg" },
  {
    name: "Skaff Market Place",
    logo: "/images/companies/skaff-market-place.jpeg",
  },
  { name: "Skaff Grobal music", logo: "/images/companies/skaff-grobal-music.jpeg" },
  { name: "Skaff Sport", logo: "/images/companies/skaff-sport.jpeg" },
  { name: "Skaff TV", logo: "/images/companies/skaff-tv.jpeg" },
];

const CompaniesWeWorkWith = () => {
  const { isMobile, isTablet } = useResponsive();
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = isMobile ? 200 : isTablet ? 250 : 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="text-center mb-8 lg:mb-12">
        <h2 className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Companies We Work With
        </h2>
        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
          Collaborating with SKAFF INVEST R GROUP and trusted partners to
          deliver exceptional results
        </p>
      </div>

      <div className="relative">
        {/* Navigation Arrows */}
        {showLeftArrow && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-full p-2 shadow-lg hover:bg-slate-800/80 transition-all duration-200 hover:scale-110 active:scale-95"
            aria-label="Scroll left"
          >
            <ChevronLeft size={isMobile ? 16 : 20} className="text-white" />
          </button>
        )}

        {showRightArrow && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-full p-2 shadow-lg hover:bg-slate-800/80 transition-all duration-200 hover:scale-110 active:scale-95"
            aria-label="Scroll right"
          >
            <ChevronRight size={isMobile ? 16 : 20} className="text-white" />
          </button>
        )}

        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto scrollbar-hide gap-4 sm:gap-6 lg:gap-8 px-2 py-4 mx-auto w-[80vw]"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {companies.map((company, index) => (
            <div
              key={company.name}
              className="flex-shrink-0 group relative"
              style={{
                width: isMobile ? "120px" : isTablet ? "140px" : "160px",
              }}
            >
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl p-3 sm:p-4 lg:p-5 transition-all duration-300 hover:border-slate-600 hover:bg-slate-700/30 hover:scale-105 hover:shadow-xl hover:shadow-black/20">
                {/* Company Logo */}
                <div className="relative mb-2 sm:mb-3">
                  <div className="aspect-square flex items-center justify-center p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors duration-300">
                    <img
                      src={company.logo}
                      alt={`${company.name} logo`}
                      className="w-full h-10 sm:h-12 lg:h-14 object-contain object-center filter grayscale group-hover:grayscale-0 transition-all duration-300"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        img.style.display = "none";
                        const fallback = img.parentElement?.querySelector(
                          ".company-fallback"
                        ) as HTMLElement | null;
                        if (fallback) fallback.style.display = "flex";
                      }}
                    />
                    {/* Fallback if image fails to load */}
                    <div className="company-fallback hidden items-center justify-center w-full h-10 sm:h-12 lg:h-14 text-slate-400 text-xs font-medium text-center p-1">
                      {company.name.split(" ")[0]}
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Company Name */}
                <div className="text-center">
                  <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors duration-200 line-clamp-2 leading-tight">
                    {company.name}
                  </span>
                </div>
              </div>

              {/* Number Badge */}
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">
                  {index + 1}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-6 space-x-1">
          {companies.map((_, index) => (
            <div key={index} className="w-1 h-1 rounded-full bg-slate-600" />
          ))}
        </div>
      </div>

      {/* Custom CSS */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default CompaniesWeWorkWith;
