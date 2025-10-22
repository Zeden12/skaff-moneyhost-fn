import React from "react";
import Navbar from "../landing/Navbar";
import Footer from "../landing/Footer";

interface AuthLayoutProps {
  children: React.ReactNode;
  image: string;
  alt: string;
}

const containerStyle = {
  minHeight: "100vh",
  background: "#0f172a",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  justifyContent: "space-between",
  padding: "32px 16px",
};
const imgStyle = {
  maxWidth: 256,
  width: "100%",
  height: "auto",
};

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, image, alt }) => (
  <div style={containerStyle}>
    {/* Show main landing navbar on auth pages */}
    <div className="w-full">
      <Navbar />
    </div>

    {/* Main content grows to push footer to bottom */}
    <main className="w-full flex-1 flex items-center justify-center pt-8 pb-8">
      <div className="w-full max-w-4xl flex flex-col md:flex-row bg-[#0f172a] rounded-2xl shadow-xl overflow-hidden">
        <div className="flex-1 flex items-center justify-center p-8">
          {children}
        </div>
        <div className="hidden md:flex flex-1 items-center justify-center bg-[#0f172a] p-8">
          <img src={image} alt={alt} style={imgStyle} />
        </div>
      </div>
    </main>

    {/* Footer for auth pages */}
    <footer className="w-full">
      <Footer />
    </footer>
  </div>
);

export default AuthLayout;
