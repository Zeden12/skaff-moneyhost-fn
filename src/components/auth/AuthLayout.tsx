import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
  image: string;
  alt: string;
}

const containerStyle = {
  minHeight: "100vh",
  background: "#0f172a",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "32px 16px",
};
const imgStyle = {
  maxWidth: 256,
  width: "100%",
  height: "auto",
};

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, image, alt }) => (
  <div style={containerStyle}>
    <div className="w-full max-w-4xl flex flex-col md:flex-row bg-[#0f172a] rounded-2xl shadow-xl overflow-hidden">
      <div className="flex-1 flex items-center justify-center p-8">
        {children}
      </div>
      <div className="hidden md:flex flex-1 items-center justify-center bg-[#0f172a] p-8">
        <img src={image} alt={alt} style={imgStyle} />
      </div>
    </div>
  </div>
);

export default AuthLayout;
