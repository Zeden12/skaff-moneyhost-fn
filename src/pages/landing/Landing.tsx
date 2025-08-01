import React from "react";
import Navbar from "../../components/landing/Navbar";
import HeroSection from "../../components/landing/HeroSection";
import FeaturesSection from "../../components/landing/FeaturesSection";
import TestimonialsSection from "../../components/landing/TestimonialsSection";
import Footer from "../../components/landing/Footer";
import CompaniesWeWorkWith from "../../components/landing/CompaniesWeWorkWith";

const Landing = () => {
  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      <Navbar />
      <main style={{ flex: 1 }}>
        <HeroSection />
        <FeaturesSection />
        <CompaniesWeWorkWith />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Landing;
