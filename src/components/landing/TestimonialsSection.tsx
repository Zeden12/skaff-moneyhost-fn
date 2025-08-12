import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";

const testimonials = [
  {
    quote:
      "Skaff money host makes it so easy to invest and grow my savings. I've never felt more in control of my money.",
    name: "John Doe",
    title: "Investor",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    quote:
      "The platform is incredibly user-friendly and the returns have been consistent. I love how easy it is to withdraw my funds.",
    name: "Sarah Johnson",
    title: "Business Owner",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    quote:
      "I was skeptical at first, but Skaff has exceeded my expectations. The local agent support makes withdrawals so convenient.",
    name: "Michael Chen",
    title: "Teacher",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    quote:
      "Finally found an investment platform that actually works for people like me. Simple, secure, and reliable.",
    name: "Emma Williams",
    title: "Nurse",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);
  const { isMobile, isTablet } = useResponsive();
  const testimonial = testimonials[index];

  // Layout logic
  const isStacked = isMobile || isTablet;

  return (
    <>
      <section
        style={{
          width: "100%",
          maxWidth: 1000,
          margin: "0 auto",
          boxSizing: "border-box",
          padding: isMobile
            ? "24px 12px 20px 12px"
            : isTablet
            ? "32px 20px 24px 20px"
            : "40px 24px 40px 24px",
          display: "flex",
          flexDirection: isStacked ? "column" : "row",
          alignItems: isStacked ? "stretch" : "flex-start",
          gap: isMobile ? 20 : isTablet ? 24 : 40,
          overflowX: "hidden",
        }}
      >
        {/* Left panel or heading */}
        <div
          style={{
            flex: isStacked ? "none" : 1,
            marginBottom: isStacked ? 24 : 0,
            textAlign: isStacked ? "center" : "left",
          }}
        >
          <h2
            style={{
              fontSize: isMobile ? 18 : isTablet ? 22 : 24,
              fontWeight: 700,
              color: "#fff",
              marginBottom: isMobile ? 6 : 12,
              lineHeight: 1.2,
            }}
          >
            Trusted by <br /> Everyday Investors
          </h2>
          <p
            style={{
              color: "#d1d5db",
              fontSize: isMobile ? 13 : 14,
              marginBottom: isMobile ? 12 : 18,
              maxWidth: 280,
              marginLeft: isStacked ? "auto" : 0,
              marginRight: isStacked ? "auto" : 0,
            }}
          >
            Hear from the people who use Skaff to invest, earn, and withdraw
            with confidence.
          </p>
          {/* Carousel navigation */}
          <div
            style={{
              display: "flex",
              justifyContent: isStacked ? "center" : "flex-start",
              gap: 12,
              marginBottom: isStacked ? 16 : 0,
            }}
          >
            <button
              aria-label="Previous testimonial"
              onClick={() =>
                setIndex((prev) =>
                  prev === 0 ? testimonials.length - 1 : prev - 1
                )
              }
              style={{
                background: "#1e293b",
                border: "none",
                borderRadius: "50%",
                width: 40,
                height: 40,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                cursor: "pointer",
                opacity: 0.85,
                transition: "background 0.2s, opacity 0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#334155")
              }
              onMouseOut={(e) => (e.currentTarget.style.background = "#1e293b")}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() =>
                setIndex((prev) =>
                  prev === testimonials.length - 1 ? 0 : prev + 1
                )
              }
              style={{
                background: "#1e293b",
                border: "none",
                borderRadius: "50%",
                width: 40,
                height: 40,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                cursor: "pointer",
                opacity: 0.85,
                transition: "background 0.2s, opacity 0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#334155")
              }
              onMouseOut={(e) => (e.currentTarget.style.background = "#1e293b")}
            >
              <ChevronRight size={20} />
            </button>
          </div>
          {/* Testimonial indicators */}
          <div
            style={{
              display: "flex",
              justifyContent: isStacked ? "center" : "flex-start",
              gap: 8,
              marginTop: 12,
            }}
          >
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setIndex(idx)}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  border: "none",
                  background: idx === index ? "#60a5fa" : "#334155",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
        {/* Testimonial content */}
        <div
          style={{
            flex: isStacked ? "none" : 2,
            background: "#181c2f",
            borderRadius: 12,
            padding: isMobile ? 16 : isTablet ? 20 : 24,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            boxSizing: "border-box",
            width: isStacked ? "100%" : "auto",
            maxWidth: isStacked ? "100%" : 450,
            margin: isStacked ? "0 auto" : 0,
          }}
        >
          <p
            style={{
              color: "#fff",
              fontSize: isMobile ? 14 : isTablet ? 16 : 18,
              fontWeight: 500,
              lineHeight: 1.5,
              marginBottom: isMobile ? 16 : 20,
              textAlign: "left",
              wordBreak: "break-word",
              width: "100%",
              maxWidth: "100%",
            }}
          >
            {testimonial.quote}
          </p>

          {/* User Info - Horizontal Layout */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              style={{
                width: isMobile ? 36 : 48,
                height: isMobile ? 36 : 48,
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: isMobile ? 13 : 14,
                  marginBottom: 2,
                }}
              >
                {testimonial.name}
              </span>
              <span style={{ color: "#94a3b8", fontSize: isMobile ? 11 : 12 }}>
                {testimonial.title}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Separate from testimonials */}
      <section
        style={{
          width: "100%",
          maxWidth: 1000,
          margin: "0 auto",
          textAlign: "center",
          padding: isMobile ? "32px 12px" : "40px 24px",
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontSize: isMobile ? 18 : 24,
            fontWeight: 600,
            marginBottom: isMobile ? 16 : 20,
            lineHeight: 1.3,
          }}
        >
          Ready to grow your money with ease?
        </h3>
        <button
          style={{
            padding: isMobile ? "12px 24px" : "14px 32px",
            borderRadius: 8,
            background: "#fff",
            color: "#0f172a",
            fontWeight: 600,
            fontSize: isMobile ? 16 : 18,
            border: "none",
            outline: "none",
            cursor: "pointer",
            transition: "all 0.2s ease",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "#f8f9fa";
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "#fff";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
          }}
        >
          Get Started
        </button>
      </section>
    </>
  );
};

export default TestimonialsSection;
